// Public contest results only. Keep the chart usable offline and during API outages.
const codeforces = (() => {
  const profile = "https://codeforces.com/profile/Anuraj77";
  const ratings = [367, 602, 757];
  let rounds = [1134, 1138, 1142];
  let distribution = {800:39, 900:2, 1000:1, Unrated:3};
  // The all-time total on the profile can exceed public user.status records.
  const profileSnapshot = { solved:58, date:"23 Dec 2026" };
  const publicSolved = () => Object.values(distribution).reduce((sum,count)=>sum+count,0);
  let status = "Snapshot · 23 Dec 2026";
  const recent = () => ratings.slice(-10);
  const stats = () => `
    <dl class="cf-stats">
      <div><dt>Rating</dt><dd>${ratings.at(-1)}</dd></div>
      <div><dt>${publicSolved() > profileSnapshot.solved ? "Public solves" : "Solved¹"}</dt>
        <dd>${Math.max(profileSnapshot.solved,publicSolved())}</dd></div>
      <div><dt>Rated contests</dt><dd>${ratings.length}</dd></div>
    </dl><span class="rating-updated">${status}</span>
    ${publicSolved() <= profileSnapshot.solved ? `<div class="rating-updated">¹ Profile total · ${profileSnapshot.date}</div>` : ""}`;

  function history() {
    const values = recent();
    const change = ratings.at(-1) - ratings[0];
    return `<h4>Rating history</h4>
      <p>${change > 0 ? "+" : ""}${change} points since my first rated contest.</p>
      <ol class="cf-rounds">${values.map((value,i) => {
        const k = ratings.length - values.length + i;
        return `<li><span>${rounds[k] ? "Round " + rounds[k] : "Contest " + (k+1)}</span>
          <b>${value}</b></li>`;
      }).join("")}</ol>
      ${ratings.length>10 ? "<small>Showing the latest 10 rated contests.</small>" : ""}`;
  }

  function slide() {
    return `<article class="work cf-work" inert>
      <div class="work-story">
        <span class="work-date">Competitive programming · Anuraj77</span>
        <h3>Codeforces</h3>
        <div data-cf-stats aria-live="polite">${stats()}</div>
        <div class="fs-links">
          <button class="start" type="button" data-open-proj="codeforces">Progress ↗</button>
          <a href="${profile}" target="_blank" rel="noopener">Profile ↗</a>
        </div>
      </div>
      <div class="work-note" data-cf-history>${history()}</div>
    </article>`;
  }

  function difficulties() {
    return `<h4>Public solves by difficulty</h4>
      <p>The public API lists ${publicSolved()} distinct problems with accepted solutions. Only those problems appear in this breakdown.</p><dl class="cf-difficulty">
      ${Object.entries(distribution).map(([rating,count])=>`<div>
        <dt>${rating}</dt><dd><meter value="${count}" max="${publicSolved()}" aria-label="${rating} difficulty"></meter>${count}</dd>
      </div>`).join("")}</dl>`;
  }

  function details() {
    return `<div data-cf-stats>${stats()}</div>
      <div data-cf-history>${history()}</div>
      <div data-cf-difficulty>${difficulties()}</div>
      <div><h4>How I track progress</h4>
        <p>Each point represents my rating after a rated contest. I count each problem once, even when I submit more than one accepted solution.</p></div>
      <div><a class="btn btn-primary btn-sm" href="${profile}" target="_blank" rel="noopener">View Anuraj77 ↗</a></div>`;
  }

  async function read(method) {
    const response = await fetch("https://codeforces.com/api/user."+method+"?handle=Anuraj77", {
      signal:AbortSignal.timeout(10000), credentials:"omit", referrerPolicy:"no-referrer"
    });
    if(!response.ok) throw new Error("Codeforces unavailable");
    const data = await response.json();
    if(data.status !== "OK" || !Array.isArray(data.result) || !data.result.length)
      throw new Error("Incomplete response");
    return data.result;
  }

  async function refresh() {
    try {
      const contests = await read("rating");
      // Space requests out to respect the public endpoint's rate limit.
      await new Promise(resolve => setTimeout(resolve,2200));
      const submissions = await read("status");
      const next = contests.map(c=>c.newRating);
      if(!next.every(Number.isSafeInteger)) return;
      const accepted = new Map();
      for(const {verdict,problem} of submissions) {
        if(verdict!=="OK") continue;
        const key=[problem.contestId ?? problem.problemsetName, problem.index].join("/");
        accepted.set(key,Number.isSafeInteger(problem.rating) ? problem.rating : "Unrated");
      }
      if(!accepted.size) return;
      const counts = {};
      for(const rating of accepted.values()) counts[rating]=(counts[rating]||0)+1;
      const names = contests.map(c=>c.contestName.match(/Round #?(\d+)/)?.[1]);
      const changed = next.slice(-10).join() !== recent().join();
      ratings.splice(0,ratings.length,...next);
      rounds = names;
      distribution = counts;
      status = "Live ratings · updated " + new Date().toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"});
      if(changed) window.dispatchEvent(new Event("ratingschange"));
    } catch {
      status = status.replace("Live ratings · updated", "Last checked");
    }
    document.querySelectorAll("[data-cf-difficulty]").forEach(el=>el.innerHTML=difficulties());
    document.querySelectorAll("[data-cf-stats]").forEach(el=>el.innerHTML=stats());
    document.querySelectorAll("[data-cf-history]").forEach(el=>el.innerHTML=history());
  }
  window.addEventListener("load",refresh,{once:true});
  setInterval(()=>{if(!document.hidden)refresh();}, 15*60*1000);
  return {slide,details,recent,ratings};
})();
