// The studio uses an orthographic camera. X points right, Y down and Z away.
(() => {

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const cloud=makeCloud();
  // Use one short-lived worker to sample the meshes. Transfer each point
  // buffer once. The same generator works synchronously for offline previews.
  let warming=false;
  function warmUp(ids) {
    const todo=ids.filter(id=>id!=="portrait" && !sculpture.cache.has(id));
    if(warming || !todo.length) return;
    const idle=window.requestIdleCallback || (fn=>setTimeout(fn,40));
    const fallback=()=>{
      if(!todo.length) { warming=false; return; }
      idle(()=>{sculpture.get(todo.shift());fallback();});
    };
    warming=true;
    const history=JSON.stringify(codeforces.recent());
    const source="const meshes=("+createSculptures.toString()+")("+history+");"+`
      onmessage=({data:ids})=>{
        for(const id of ids) {
          const mesh=meshes.get(id);
          postMessage({id,mesh},[mesh.buffer]);
        }
        postMessage(null);
      };`;
    const url=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
    try {
      const worker=new Worker(url);
      worker.onmessage=({data})=>{
        if(!data) {worker.terminate();warming=false;return;}
        if(data.id==="codeforces" && history!==JSON.stringify(codeforces.recent())) return;
        if(!sculpture.cache.has(data.id)) sculpture.cache.set(data.id,data.mesh);
      };
      worker.onerror=()=>{worker.terminate();fallback();};
      worker.postMessage(todo);
    } catch {fallback();}
    finally {URL.revokeObjectURL(url);}
  }
  setup(document.getElementById("studio"));

  function setup(canvas) {
    const ctx = canvas.getContext("2d");
    let scene=null, lastMorph, lastTarget;
    let position=0, changedAt=0, mix=0, previousLabel="";
    let w,h,light,scale,base,mobile,ink,paper,grid,labInset=0;
    let yaw=-.31,frame,last=0;
    const cursor={x:0,y:0,tx:0,ty:0,dx:0,dy:0,force:0,active:false,
      turn:0,tilt:0,turnSpeed:0,tiltSpeed:0,dt:0};
    // Analytic critically damped spring, stable even after a slow frame.
    function follow(key,speed,goal,rate,dt) {
      const delta=cursor[key]-goal;
      const v=cursor[speed]+rate*delta;
      const decay=Math.exp(-rate*dt);
      cursor[key]=goal+(delta+v*dt)*decay;
      cursor[speed]=(cursor[speed]-rate*v*dt)*decay;
    }
    function moveCamera(time,dt){
      cursor.dt=dt;
      const ease=1-Math.exp(-dt*24);
      cursor.dx=(cursor.tx-cursor.x)*ease;
      cursor.dy=(cursor.ty-cursor.y)*ease;
      cursor.x+=cursor.dx; cursor.y+=cursor.dy;
      const tracking=cursor.active && !document.getElementById("main").inert;
      const turn=tracking ? Math.tanh(cursor.tx/210)*.244 : 0;
      const tilt=tracking ? Math.tanh((cursor.ty+190)/170)*.112 : 0;
      follow("turn","turnSpeed",turn+.048*Math.sin(time*.00069),11,dt);
      follow("tilt","tiltSpeed",tilt+.015*Math.sin(time*.00094),10,dt);
      const speed=Math.hypot(cursor.dx,cursor.dy)/Math.max(.001,dt);
      const strength=tracking ? .065+Math.min(.84,speed/820) : 0;
      cursor.force+=(strength-cursor.force)*(1-Math.exp(-dt*(strength>cursor.force?27:7)));
    }
    function rect(x, y, width, height, color, radius = 0) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      ctx.fill();
    }
    function oval(x, y, rx, ry, fill, stroke) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI*2);
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
    }
    function line(x, y, X, Y) {
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(X,Y); ctx.stroke();
    }

    function room() {
      const cx = w/2, cy = h*.49;
      ctx.save();
      ctx.translate(cx, cy);
      const fade = ctx.createRadialGradient(0, 0, h*.25, 0, 0, Math.max(w*.55,h*.63));
      fade.addColorStop(0, grid);
      fade.addColorStop(.75, light ? "#15151017" : "#efefe920");
      fade.addColorStop(1, "transparent");
      ctx.strokeStyle = fade;
      const x = w*.265, y = h*.285;
      for (const f of [1,1.12,1.28,1.5,1.8,2.22]) ctx.strokeRect(-x*f,-y*f,x*2*f,y*2*f);
      for (let i=-4; i<=4; i++) {
        const a = x*i/4;
        line(a,-y,a,y);
        for (const sign of [-1,1]) line(a,y*sign,a*2.25,y*sign*2.25);
      }
      for (let j=-1; j<=1; j++) {
        const b = y*j/2;
        line(-x,b,x,b);
        for (const sign of [-1,1]) line(x*sign,b,x*sign*2.25,b*2.25);
      }
      ctx.restore();
    }

    function lettering(radius, depth, name = "ANURAJ SATAV") {
      ctx.save();
      // Keep the lab inscription between the two columns of skill details.
      if(name==="SYSTEMS LAB" && !mobile){
        ctx.translate(0,depth*.18);
        ctx.scale(.62,.76);
      }
      ctx.font = '1000 112px "Arial Black", "Helvetica Neue", Arial, sans-serif';
      ctx.textAlign = "center";
      const spacing = 6;
      const widths = [...name].map(char=>ctx.measureText(char).width+spacing);
      const length = widths.reduce((a,b)=>a+b);
      let offset = -length/2;
      for (const [i,char] of [...name].entries()) {
        const t = (offset+widths[i]/2)/length*1.58;
        offset += widths[i];
        ctx.save();
        ctx.translate(radius*.95*Math.sin(t),depth*.92*Math.cos(t));
        const sx = radius*1.5/length;
        ctx.transform(sx*Math.cos(t),-depth*1.45/length*Math.sin(t),0,radius/580,0,0);
        for (let layer=19;layer>=0;layer--) {
          ctx.fillStyle = layer ? (light ? "#797974" : "#62625f") : ink;
          ctx.fillText(char,-layer*Math.sin(t)*1.3,-layer*.51);
        }
        ctx.restore();
      }
      ctx.restore();
    }

    // A static star field frames the portrait until the gallery comes into view.
    function portraitSky(x,y,r,alpha) {
      ctx.save();
      ctx.translate(x,y);
      ctx.scale(r,r);
      ctx.globalAlpha=alpha;
      const sun=ctx.createRadialGradient(0,0,.15,0,0,Math.min(1.6,y/r,(h-y)/r));
      sun.addColorStop(0,light?"#ffae6060":"#fc601138");
      sun.addColorStop(1,"#ff763000");
      ctx.fillStyle=sun;
      ctx.fillRect(-1.6,-1.6,3.2,3.2);
      const orange=light?"#bb480a":"#ff904e";
      ctx.lineWidth=1/r;
      const orbit=ctx.createLinearGradient(-1,0,1,0);
      orbit.addColorStop(0,orange);
      orbit.addColorStop(.25,"transparent");
      orbit.addColorStop(.75,"transparent");
      orbit.addColorStop(1,orange);
      ctx.strokeStyle=orbit;
      for(const [radius,tilt] of [[1.18,-.44],[1.28,-.33]]){
        ctx.globalAlpha=alpha*(radius<1.2?.52:.27);
        ctx.beginPath();
        ctx.ellipse(0,0,radius,.44,tilt,0,Math.PI*2);
        ctx.stroke();
      }
      ctx.globalAlpha=alpha;
      for(const [cx,cy,size] of [[-.86,-.59,.083],[.77,-.88,.043],[.99,.38,.065],[-1.12,.25,.032]]){
        ctx.save();
        ctx.translate(cx,cy);
        ctx.scale(size,size);
        ctx.fillStyle=orange;
        ctx.beginPath();
        ctx.moveTo(0,-1);
        for(let k=0;k<4;k++){
          ctx.quadraticCurveTo(.09,-.09,1,0);
          ctx.rotate(Math.PI/2);
        }
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    function paint() {
      if(!scene || !w || !h) return;
      ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      ctx.clearRect(0,0,w,h);
      // Leave room for the skill example on phones. Ease the same camera
      // between chapters to avoid a jump at the active section boundary.
      const proximity=Math.max(0,1-Math.abs(position-scene.ids.indexOf("lab")));
      const inset=labInset*proximity*proximity*(3-2*proximity);
      scale=Math.min(w/(mobile?560:1030),(h-inset)/612);
      base=(h+inset)*.5+scale*118;
      const progress=Math.min(1,position/.74);
      const intro=1-progress*progress*(3-2*progress);
      const portraitScale=Math.min(w/(mobile?535:950),h/510);
      const centerX=w*(mobile ? .5 : .728);
      const centerY=mobile ? Math.max(h*.37,portraitScale*197) : h*.49;
      if(intro)portraitSky(centerX,centerY,portraitScale*192,intro);
      ctx.globalAlpha=1-intro;
      if(intro<1)room();
      ctx.translate(w/2,base);
      const radius=Math.min(w*.47,scale*(mobile?282:505));
      const depth = radius*(mobile ? .34 : .25);
      const side = depth*.28;
      // Follow the CSS background transition, including mid-scroll reversals.
      if(!motion.matches && performance.now()-changedAt<680) {
        const rgb=getComputedStyle(canvas.parentElement).backgroundColor.match(/[\d.]+/);
        mix=Math.max(0,Math.min(1,(Number(rgb[0])-9)/236));
      } else mix=Number(light);
      const tint = (dark,bright,alpha=1) => {
        const v=Math.round(dark+(bright-dark)*mix);
        return "rgba("+v+","+v+","+Math.round(v*.975)+","+alpha+")";
      };
      const rim = tint(55,194);
      paper=tint(18,230); ink=tint(245,21);
      oval(0,side,radius,depth,rim);
      rect(-radius,0,2*radius,side,rim);
      oval(0,0,radius,depth,paper,light?"#989891":"#686862");
      oval(0,0,radius*.67,depth*.67,paper,grid);
      oval(0,0,178*scale,26*scale,"#0003");
      const low=Math.floor(position);
      const from=scene.ids[low];
      const to=scene.ids[Math.min(low+1,scene.ids.length-1)];
      ctx.globalAlpha=1;
      ctx.save();
      const zoom=scale+(portraitScale-scale)*intro;
      ctx.translate((centerX-w/2)*intro,(centerY-base+166*portraitScale)*intro-39*scale*(1-intro));
      ctx.scale(zoom,zoom);
      const signal=typeof readSoundPulse==="function" && readSoundPulse();
      const blend=cloud.render(ctx,from,to,position-low,yaw,motion.matches?0:last,mix,mobile,motion.matches,cursor,signal);
      // Publish the eased particle blend, including the holds at both ends.
      const morph=low+blend, target=scene.ids[scene.index];
      if(morph!==lastMorph || target!==lastTarget){
        lastMorph=morph;
        lastTarget=target;
        window.dispatchEvent(new CustomEvent("particleblend",{detail:{
          from,to,blend,morph,target,still:motion.matches
        }}));
      }
      ctx.restore();
      if(scene.index===0)return;
      ctx.save();
      if(!motion.matches) {
        const arrival=Math.min(1,Math.max(0,(last-changedAt)/360));
        const ease=arrival*arrival*(3-2*arrival);
        if(previousLabel && ease<1){
          ctx.save();
          ctx.globalAlpha=1-ease;
          ctx.translate(0,-ease*16);
          lettering(radius,depth,previousLabel);
          ctx.restore();
        }
        ctx.globalAlpha=ease;
        ctx.translate(0,(1-ease)*16);
      }
      lettering(radius,depth,scene.label);
      ctx.restore();
    }

    function loop(time) {
      if (!scene || motion.matches) return;
      const diff=scene.progress-position;
      const moving=Math.abs(diff)>.0005;
      const delta=Math.max(0,time-last);
      if(delta>0) {
        const dt=Math.min(.05,delta/1000);
        moveCamera(time,dt);
        position+=moving ? diff*(1-Math.exp(-Math.min(delta,50)/78)) : diff;
        const angle=.105*Math.sin(position*Math.PI*2);
        yaw+=(-.32+angle-yaw)*(1-Math.exp(-dt*7));
        last=time;
        paint();
      }
      frame=requestAnimationFrame(loop);
    }

    function refresh() {
      w=canvas.clientWidth; h=canvas.clientHeight;
      const dpr=Math.min(devicePixelRatio,2);
      canvas.width=Math.round(w*dpr); canvas.height=Math.round(h*dpr);
      mobile=w<860;
      const labTop=parseFloat(getComputedStyle(canvas).getPropertyValue("--lab-top"));
      labInset=labTop ? Math.max(0,Math.min(labTop-canvas.offsetTop,h-128)) : 0;
      palette();
    }

    function palette(){
      if(!scene) return;
      cancelAnimationFrame(frame);
      light=(document.documentElement.dataset.theme==="light") !== (scene.index%2===1);
      grid=light?"#19191335":"#efefe934";
      if(motion.matches) { yaw=-.31; position=scene.index; }
      paint();
      if (!motion.matches) frame=requestAnimationFrame(loop);
    }

    window.addEventListener("ratingschange",()=>{
      sculpture.cache.delete("codeforces");
      warmUp(["codeforces"]);
      if(motion.matches) paint();
    });
    window.addEventListener("scenechange",({detail})=>{
      const reset=!scene || scene.ids!==detail.ids;
      const changed=reset || scene.index!==detail.index;
      if(changed) previousLabel=scene?.index ? scene.label : "";
      scene=detail;
      if(reset) {
        lastMorph=undefined;
        position=detail.progress;
        warmUp(detail.ids);
      }
      if(changed) {
        clearComponent();
        changedAt=performance.now();
        palette();
      }
    });
    let hovered=-1;
    function componentEvent(index,event) {
      const detail={index,commit:event?.type==="click",x:event?.clientX,y:event?.clientY};
      canvas.dispatchEvent(new CustomEvent("boardcomponent",{detail}));
    }
    function clearComponent(){
      canvas.style.cursor="";
      if(hovered<0)return;
      hovered=-1;
      componentEvent(-1);
    }
    function inspectModel(event){
      if(event.type==="pointermove" && event.pointerType==="touch")return;
      // Ignore the intro, scattered particles between stops, and the stage.
      if(!scene || scene.index===0 || Math.abs(lastMorph-scene.index)>.08)
        return clearComponent();
      const bounds=canvas.getBoundingClientRect();
      const x=(event.clientX-bounds.left-w/2)/scale;
      const y=(event.clientY-bounds.top-base)/scale+39;
      const {hit,component}=cloud.pick(x,y,(event.pointerType==="touch"?16:12)/scale);
      if(!hit)return clearComponent();
      if(component>=0){
        hovered=component;
        componentEvent(component,event);
      }else if(hovered>=0){
        clearComponent();
      }
      canvas.style.cursor="pointer";
      if(event.type==="click"){
        canvas.dispatchEvent(new CustomEvent("modelreplay",{detail:lastTarget}));
      }
    }
    // Native click handles mouse, pen and taps without firing on touch scroll.
    canvas.addEventListener("pointermove",inspectModel);
    canvas.addEventListener("click",inspectModel);
    canvas.addEventListener("pointerleave",clearComponent);
    canvas.addEventListener("pointercancel",clearComponent);
    window.addEventListener("blur",clearComponent);
    window.addEventListener("scroll",clearComponent,{passive:true});
    function trackPointer(e) {
      if(motion.matches || !e.isPrimary) return;

      const bounds=canvas.getBoundingClientRect();
      cursor.tx=(e.clientX-bounds.left-w*.5)/scale;
      cursor.ty=(e.clientY-bounds.top-base)/scale+39;
      if(!cursor.active) { cursor.x=cursor.tx; cursor.y=cursor.ty; }
      cursor.active=true;
    }
    function release(){ cursor.active=false; }
    window.addEventListener("pointermove",trackPointer,{passive:true});
    window.addEventListener("pointerdown",trackPointer,{passive:true});
    document.documentElement.addEventListener("pointerleave",release);
    window.addEventListener("pointercancel",release);
    window.addEventListener("pointerup",e=>{if(e.pointerType!=="mouse") release();});
    window.addEventListener("blur",release);
    window.addEventListener("skillchange",()=>{if(motion.matches)paint();});
    new ResizeObserver(refresh).observe(canvas);
    motion.addEventListener("change",refresh);
    window.addEventListener("as-theme-change",()=>{changedAt=performance.now();palette();});
    refresh();
  }
})();
