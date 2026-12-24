// Short local cues and sampled keystrokes. No audio context until the visitor opts in.
const readSoundPulse = (() => {
  const toggle = document.getElementById("soundBtn");
  const volume = document.getElementById("soundVolume");
  const readout = document.getElementById("volumeValue");
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) {
    toggle.parentElement.hidden = true;
    return () => 0;
  }
  let audio, output, grains;
  let enabled = false;
  let frame, cueBus, activeModel, routing, sweep, sweepLevel;
  let dust, dustEnd = 0, lastHover = -Infinity;
  // D major pentatonic, ascending from the processor to the chipset.
  const notes = [293.66, 329.63, 369.99, 440, 493.88, 587.33, 659.25, 739.99];

  // Read the site's master output after volume and mute, never the microphone.
  const bars = [...toggle.querySelectorAll(".audible line")];
  const idle = bars.map(bar => bar.y2.baseVal.value - 12);
  const levels = new Float32Array(bars.length);
  // Record the actual cue offsets alongside the audio graph, so the renderer
  // follows the Web Audio clock even if the display drops a frame.
  const signal = {levels, level:0, model:null, time:0, beats:[]};
  let cueStart = 0;
  function beat(delay) {
    signal.beats.push(delay);
    return delay;
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let analyser, samples, meterUntil = 0;

  function setBar(i, height) {
    bars[i].y1.baseVal.value = 12 - height;
    bars[i].y2.baseVal.value = 12 + height;
  }

  function resetMeter() {
    meterUntil = 0;
    levels.fill(0);
    idle.forEach((height, i) => setBar(i, height));
    return 0;
  }

  // The studio calls this once per frame so the bars and cloud share a sample.
  function drawMeter() {
    if (!meterUntil) return 0;
    if (audio.currentTime > meterUntil || audio.state !== "running") return resetMeter();
    analyser.getFloatTimeDomainData(samples);
    // Seven adjacent slices of waveform, with quick attack and softer decay.
    const width = Math.floor(samples.length / bars.length);
    let sum = 0;
    for (let i = 0; i < bars.length; i++) {
      let peak = 0;
      for (let j = i * width; j < (i + 1) * width; j++) {
        peak = Math.max(peak, Math.abs(samples[j]));
      }
      const target = Math.min(1, Math.sqrt(peak * 18));
      levels[i] += (target - levels[i]) * (target > levels[i] ? .85 : .19);
      const height = idle[i] + (10 - idle[i]) * levels[i] * (1 - .14 * Math.abs(i - 3));
      setBar(i, height);
      sum += levels[i];
    }
    signal.level = sum / levels.length;
    signal.model = activeModel;
    signal.time = audio.currentTime - cueStart;
    return signal;
  }

  function meterThrough(end) {
    if (reduced.matches || !volume.valueAsNumber) return;
    meterUntil = Math.max(meterUntil, end + .32);
  }
  reduced.addEventListener("change", resetMeter);

  let keyTaps, tapIndex=0;
  // Two dry 80 ms recordings share a buffer and the existing master gain.
  window.addEventListener("workstationkey",({detail})=>{
    if(!keyTaps || !ready() || !volume.valueAsNumber || (reduced.matches && !detail?.manual) ||
       frame?.target!=="workstation" || document.getElementById("main").inert)return;
    const voice=audio.createBufferSource();
    const gain=audio.createGain();
    voice.buffer=keyTaps;
    gain.gain.value=.15;
    voice.connect(gain).connect(output);
    const now=audio.currentTime;
    voice.start(now,(tapIndex++%2)*.08,.08);
    meterThrough(now+.08);
  });

  function init() {
    audio = new Context({latencyHint:"interactive"});
    fetch("./assets/key-taps.wav")
      .then(response=>response.arrayBuffer())
      .then(bytes=>audio.decodeAudioData(bytes))
      .then(buffer=>{keyTaps=buffer;})
      .catch(()=>{}); // An unavailable sample should not mute the other effects.
    output = audio.createGain();
    output.gain.value = 0;
    output.connect(audio.destination);
    analyser = audio.createAnalyser();
    analyser.fftSize = 2048;
    output.connect(analyser);
    samples = new Float32Array(analyser.fftSize);
    routing = output;
    grains = audio.createBuffer(1, Math.ceil(audio.sampleRate * .32), audio.sampleRate);
    const noise = grains.getChannelData(0);
    for (let i = 0; i < noise.length; i++) noise[i] = Math.random() * 2 - 1;

    // A single filtered noise layer follows the moving cloud in both directions.
    sweep = audio.createBiquadFilter();
    sweep.type = "bandpass";
    sweep.Q.value = 1.3;
    sweepLevel = audio.createGain();
    sweepLevel.gain.value = 0;
    sweep.connect(sweepLevel).connect(output);
  }

  function savePreferences() {
    try {
      localStorage.setItem("as_audio", JSON.stringify({enabled, volume:volume.valueAsNumber}));
    } catch { /* Private browsing can disable storage. */ }
  }

  function updateVolume() {
    const level = volume.valueAsNumber;
    if (!level || !enabled) resetMeter();
    const text = level + "%";
    readout.textContent = text;
    volume.title = "Sound effects volume · " + text;
    volume.setAttribute("aria-valuetext", text);
    // The midpoint retains the original master gain. Smooth rapid slider changes.
    if (output) output.gain.setTargetAtTime(enabled ? .64 * level / 100 : 0, audio.currentTime, .008);
  }

  function setEnabled(on) {
    enabled = on;
    if (!on && audio) hush();
    toggle.setAttribute("aria-pressed", String(on));
    toggle.title = on ? "Mute sound effects" : "Enable sound effects";
    updateVolume();
  }

  function envelope(start, attack, length, level) {
    const gain = audio.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, start + length);
    gain.connect(routing);
    meterThrough(start + length);
    return gain;
  }

  function tone(hz, delay, length, level, end = hz) {
    const start = (routing === cueBus ? cueStart : audio.currentTime) + delay;
    const voice = audio.createOscillator();
    voice.frequency.setValueAtTime(hz, start);
    voice.frequency.exponentialRampToValueAtTime(end, start + length);
    voice.connect(envelope(start, .006, length, level));
    voice.start(start);
    voice.stop(start + length);
  }

  // A quiet glass strike with a slightly inharmonic upper partial.
  function strike(hz, delay = 0, level = .14) {
    tone(hz, delay, .24, level);
    tone(hz * 2.012, delay, .095, level * .32);
  }

  const controls = toggle.parentElement;
  let closeTimer;
  function showVolume() {
    clearTimeout(closeTimer);
    controls.classList.add("open");
  }
  function hideVolume() {
    clearTimeout(closeTimer);
    controls.classList.remove("open");
  }
  controls.addEventListener("pointerenter", event => {
    if (event.pointerType !== "touch") showVolume();
  });
  controls.addEventListener("pointerdown", showVolume);
  controls.addEventListener("pointerleave", event => {
    if (event.pointerType !== "touch" && !event.buttons) {
      closeTimer = setTimeout(hideVolume, 140);
    }
  });
  document.addEventListener("pointerup", event => {
    if (event.pointerType === "mouse" && !controls.matches(":hover")) hideVolume();
  });
  document.addEventListener("pointerdown", event => {
    if (!controls.contains(event.target)) hideVolume();
  });
  controls.addEventListener("focusin", showVolume);
  controls.addEventListener("focusout", event => {
    if (!controls.contains(event.relatedTarget)) hideVolume();
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !controls.classList.contains("open")) return;
    if (document.activeElement === volume) toggle.focus();
    hideVolume();
  });

  volume.addEventListener("input", () => {
    updateVolume();
    savePreferences();
  });

  toggle.addEventListener("click", async () => {
    setEnabled(!enabled);
    savePreferences();
    if (!enabled) return;
    try {
      if (!audio) {
        init();
        updateVolume();
      }
      await audio.resume();
      if (enabled && frame) sync(frame);
    } catch {
      setEnabled(false);
      savePreferences();
      toggle.title = "Audio unavailable in this browser";
    }
  });

  // Restore the level independently of mute, including a saved zero.
  let saved;
  try { saved = JSON.parse(localStorage.getItem("as_audio")); } catch {}
  if (Number.isFinite(saved?.volume)) volume.value = saved.volume;
  setEnabled(saved?.enabled === true);
  if (enabled) {
    try {
      init();
      updateVolume();
      // Returning visitors may need a fresh gesture to unlock Web Audio.
      if (audio.state === "suspended") {
        const unlock = () => {
          if (enabled && audio.state === "suspended") audio.resume().catch(() => {});
        };
        const gestures = ["pointerdown", "pointerup", "keydown"];
        for (const name of gestures) document.addEventListener(name, unlock, true);
        audio.addEventListener("statechange", () => {
          if (audio.state === "running") {
            for (const name of gestures) document.removeEventListener(name, unlock, true);
          }
        });
      }
    } catch {
      setEnabled(false);
    }
  }

  const ready = () => enabled && !document.hidden && audio.state === "running";
  function texture(hz, end, delay, length, attack, level, resonance = 1.7) {
    const start = (routing === cueBus ? cueStart : audio.currentTime) + delay;
    const source = audio.createBufferSource();
    source.buffer = grains;
    const filter = audio.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = resonance;
    filter.frequency.setValueAtTime(hz, start);
    filter.frequency.exponentialRampToValueAtTime(end, start + length);
    source.connect(filter).connect(envelope(start, attack, length, level));
    source.start(start, 0, length);
  }

  // Use the model ID, since filtering the gallery changes project positions.
  const sceneCues = {
    workstation() {
      // A soft chord under two glints from the floating charts.
      tone(146.83, 0, .41, .16);
      tone(220, .028, .37, .12);
      tone(369.99, .055, .32, .085);
      strike(880, .112, .068);
      strike(1174.66, .184, .046);
    },
    repomind() {
      // One signal at the hub, then a ripple across the seven nodes.
      tone(330, 0, .18, .17, 147);
      [0, 3, 5, 2, 4, 6, 5].forEach((note, i) =>
        strike(notes[note] * 1.5, beat(.045 + i * .034), .083 - i * .006));
    },
    gharsetu() {
      // Two wooden knocks with a hollow body resonance.
      for (const delay of [0, .165]) {
        texture(1550, 570, beat(delay), .064, .002, .5, .9);
        tone(222, delay, .19, .22, 156);
        tone(505, delay, .106, .094, 394);
      }
    },
    ashavani() {
      // Mic switch, breath, then a warm voiced swell with shifting harmonics.
      texture(2700, 940, 0, .055, .002, .35);
      texture(760, 1700, .038, .29, .08, .18);
      [1, 2, 3, 5].forEach((h, i) => {
        tone(196*h, .058, .23, [.09,.095,.05,.018][i], 233*h);
        tone(211*h, .168, .285, [.12,.044,.075,.028][i], 294*h);
      });
    },
    "cashfree-sarvam"() {
      // The robot answers in short, alternating pitch bends.
      tone(493.88, beat(0), .136, .127, 988);
      tone(880, beat(.108), .094, .092, 440);
      tone(587.33, beat(.206), .17, .126, 1175);
      tone(1175, .206, .09, .034, 2350);
    },
    codeforces() {
      // Keyboard ticks and a pitched chime for each rating point.
      const ratings=codeforces.recent();
      const min=Math.min(...ratings), range=Math.max(100,Math.max(...ratings)-min);
      ratings.forEach((rating,i)=>{
        const at=beat(i*Math.min(.135,.68/ratings.length));
        const hz=notes[Math.round((rating-min)*7/range)];
        tone(980,at,.029,.048,140);
        strike(hz,at+.012,.092);
        if(i===ratings.length-1) tone(hz*1.5,at+.042,.26,.055);
      });
    },
    worldquant() {
      // Trace the seven bars in the same rising and dipping order.
      [0, 2, 1, 4, 3, 5, 7].forEach((note, i) =>
        tone(notes[note], beat(i * .049), i === 6 ? .24 : .097, .108));
    },
    "digital-detective"() {
      // A narrowing lens sweep comes into focus with a glass ping.
      texture(380, 3250, 0, .24, .13, .41, 4);
      tone(220, 0, .21, .07, 1320);
      strike(987.76, .17, .112);
    },
    "llm-pipeline"() {
      // Token taps, processor pulse, three orbits and the central query.
      [330,392,494,587,247,494,659,784,988].forEach((hz,i)=>{
        const at=beat(i<4 ? i*.043 : .18+(i-4)*.063);
        tone(hz,at,i<4 ? .065 : i===8 ? .32 : .14,.074,i===4 ? 494 : hz*1.012);
      });
    },
    journey() {
      // A mallet taps the trophy, exciting several metallic overtones.
      texture(3100, 1300, 0, .048, .003, .22);
      tone(440, 0, .42, .15);
      tone(442, .003, .32, .048);
      tone(1184, 0, .25, .057);
      tone(2147, 0, .125, .026);
      tone(659.25, .138, .275, .078);
    },
    lab() {
      // Relay click and five quick pulses, one for each board component.
      texture(1780, 520, 0, .042, .002, .29);
      tone(164.81, 0, .195, .125, 329.63);
      [0, 2, 1, 4, 3].forEach((note, i) => {
        const hz = notes[note] * 2;
        tone(hz, beat(.045 + i * .05), .064, .095, hz * 1.032);
      });
      tone(880, .307, .104, .071);
    },
    archive() {
      // Three sheets riffle past, then the folder snaps shut.
      for (const delay of [0, .064, .132]) {
        texture(950, 4900, beat(delay), .136, .036, .165, .82);
        texture(3800, 880, delay + .044, .093, .011, .115, .72);
      }
      texture(1350, 370, .284, .09, .004, .29, .8);
      tone(238, .284, .126, .14, 126);
    },
    contact() {
      // The envelope takes off and resolves to a two-note delivery chime.
      texture(510, 2700, 0, .23, .088, .26, 1.15);
      tone(247, .015, .159, .076, 739.99);
      strike(659.25, beat(.114), .106);
      strike(987.76, beat(.18), .091);
    }
  };

  function fadeCue() {
    if (cueBus) cueBus.gain.setTargetAtTime(0, audio.currentTime, .024);
    cueBus = null;
    activeModel = null;
  }

  function hush() {
    resetMeter();
    fadeCue();
    sweepLevel.gain.cancelScheduledValues(audio.currentTime);
    sweepLevel.gain.setTargetAtTime(0, audio.currentTime, .012);
  }

  function playScene(model) {
    fadeCue();
    activeModel = model;
    cueStart = audio.currentTime;
    signal.beats.length = 0;
    // Send only this model's voices through its fade, leaving UI sounds alone.
    cueBus = audio.createGain();
    cueBus.connect(output);
    routing = cueBus;
    try {
      sceneCues[model]();
    } finally {
      routing = output;
    }
  }

  function sync(next) {
    const {from, to, blend, morph, target, still} = next;
    const now = audio.currentTime;
    const elapsed = Math.max(.008, now - (frame?.time ?? now));
    const delta = morph - (frame?.morph ?? morph);
    const speed = Math.min(1, Math.abs(delta) / (elapsed * 5));
    // Same scatter curve as the particle renderer. Schedule a gentle release
    // each frame so stopping halfway through a morph also settles to silence.
    const scatter = 4 * blend * (1 - blend);
    const gain = sweepLevel.gain;
    gain.cancelScheduledValues(now);
    if (!still && speed && scatter) {
      // Extend the same source while moving. Stop it after the release
      // instead of continuously processing noise at rest or while muted.
      if (now >= dustEnd) {
        dust = audio.createBufferSource();
        dust.buffer = grains;
        dust.loop = true;
        dust.connect(sweep);
        dust.start(now);
      }
      dustEnd = now + .4;
      meterThrough(dustEnd);
      dust.stop(dustEnd);
      sweep.frequency.setTargetAtTime(470 + 1300 * blend + 420 * speed, now, .026);
      gain.setTargetAtTime(.32 * Math.sqrt(speed * scatter), now, .018);
      gain.setTargetAtTime(0, now + .045, .038);
    } else {
      gain.setTargetAtTime(0, now, .03);
    }

    const weight = model => model === from ? 1 - blend : model === to ? blend : 0;
    if (cueBus) {
      const presence = weight(activeModel);
      if (presence < .08) fadeCue();
      else cueBus.gain.setTargetAtTime(Math.sqrt(presence), now, .022);
    }
    // Skip models crossed on a long jump. A partial reversal keeps the
    // existing voice instead of striking the same note again.
    if (activeModel !== target && weight(target) >= .92 && sceneCues[target]) {
      playScene(target);
    }
  }

  window.addEventListener("particleblend", ({detail}) => {
    if (ready() && frame) sync(detail);
    frame = {...detail, time:audio?.currentTime};
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && audio) hush();
  });

  document.getElementById("studio").addEventListener("modelreplay", async ({detail:model}) => {
    if (!enabled || !volume.valueAsNumber) {
      showToast(enabled ? "Raise the volume to replay this model." : "Turn on sound to replay this model.");
      return;
    }
    if (audio.state === "suspended") {
      try { await audio.resume(); } catch { return; }
    }
    // Reuse the arrival cue and its beat clock, even on repeated clicks.
    if (ready() && frame?.target === model && sceneCues[model]) playScene(model);
  });

  window.addEventListener("skillchange", ({detail:index}) => {
    if (!ready() || audio.currentTime - lastHover < .085) return;
    lastHover = audio.currentTime;
    strike(notes[index] * 2, 0, .085);
  });
  window.addEventListener("skillpin", ({detail:{index, pinned}}) => {
    if (!ready()) return;
    const hz = notes[index];
    strike(hz * (pinned ? 1 : 1.5));
    strike(hz * (pinned ? 1.5 : 1), .065);
  });

  // Read the old bit before the matrix replaces its buttons.
  document.addEventListener("click", event => {
    // Opening a panel also activates its default tab programmatically.
    if (!event.isTrusted || !ready()) return;
    const bit = event.target.closest("[data-bit]");
    if (bit) {
      const hz = notes[Number(bit.dataset.bit)];
      const turningOn = bit.getAttribute("aria-pressed") === "false";
      tone(hz * (turningOn ? 1 : 2), 0, .115, .18, hz * (turningOn ? 2 : 1));
    } else if (event.target.closest("[data-open-proj], #skillCase, [data-panel], .lab-tab")) {
      tone(590, 0, .07, .12, 310);
      strike(notes[4], .034, .075);
    }
  }, true);
  return drawMeter;
})();
