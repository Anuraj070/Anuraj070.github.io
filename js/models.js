// One spatially ordered point set per model. The same index follows a
// continuous path through every shape, including the workstation.
function createSculptures(ratings) {
  const cache = new Map();
  const chartHeights=[56,104,76,162,126,196,248];
  const count = 144000;
  const snippet=["def score(x):","return x.mean()",">>>"];
  // IDs 1–10 are the floating panels, candles and cursor.
  const keyBase=11;
  const keyId=(row,column)=>keyBase+row*15+column;
  // Position, luminance, material and independently moving part.
  const stride = 6;
  function spread(x) {
    x = (x | x << 8) & 0x00ff00ff;
    x = (x | x << 4) & 0x0f0f0f0f;
    x = (x | x << 2) & 0x33333333;
    return (x | x << 1) & 0x55555555;
  }
  // One anchor per contest, shared by the particle mesh and projected labels.
  function ratingPoints() {
    const values=ratings.slice(-10);
    const low=Math.min(...values), span=Math.max(100,Math.max(...values)-low);
    return values.map((rating,i)=>({
      rating, x:values.length===1 ? 0 : -151+302*i/(values.length-1),
      y:-103-165*(rating-low)/span, z:-44
    }));
  }
  function build(id) {
    const chalk = 1, steel = .65, dark = .025, orange = 2;
    const candidates = [];
    let area = 0, seed = 71;
    const random = () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296);
    let component=0, partId=0;
    function surface(weight, sample) {
      area += weight;
      candidates.push({end:area, sample, component, partId});
    }

    // A small depth buffer rejects surfaces inside neighbouring parts.
    const depth = new Float32Array(1024*1024).fill(Infinity);
    const points = new Float32Array(depth.length * stride);
    const cells = [];
    function point(x,y,z,material,shade) {
      const u = Math.floor(2*(256+x*.945+z*.327));
      const v = Math.floor(2*(405+y+.083*x-.24*z));
      const key = u+v*1024;
      const d = z*.945-x*.327+y*.255;
      if (d>=depth[key]) return;
      if (depth[key]===Infinity) cells.push(key);
      depth[key]=d;
      const i=key*stride;
      points[i]=x; points[i+1]=y; points[i+2]=z;
      points[i+3]=shade*(material===orange?1:material);
      points[i+5]=component ? component-1 : partId;
      points[i+4]=component || (material===orange?1:0);
    }
    const unit=()=>random()-.5;
    function box(x,y,z,w,h,d,color=chalk) {
      surface(w*h,()=>point(x+w*unit(),y+h*unit(),z-d/2,color,.91));
      surface(w*d*.31,()=>point(x+w*unit(),y-h/2,z+d*unit(),color,1.12));
      surface(h*d*.38,()=>point(x+w/2,y+h*unit(),z+d*unit(),color,.42));
    }
    function ball(x,y,z,r,color) {
      surface(4*r*r,()=>{
        const a=random()*Math.PI*2, v=unit()*2, l=Math.sqrt(1-v*v);
        const u=l*Math.cos(a), w=l*Math.sin(a);
        point(x+u*r,y+v*r,z+w*r,color,.29+.84*Math.max(0,-.48*u-.61*v-.63*w));
      });
    }
    function rod(a,b,width,color=chalk) {
      const [dx,dy,dz]=b.map((v,i)=>v-a[i]);
      const length=Math.hypot(dx,dy,dz);
      const n=Math.hypot(dx,dy);
      surface(width*length*1.5,()=>{
        const t=random(), angle=Math.PI*2*random();
        const u=Math.cos(angle)*width*.5, v=Math.sin(angle)*width*.5;
        point(a[0]+t*dx-dy*u/n-dx*dz*v/(n*length),
          a[1]+t*dy+dx*u/n-dy*dz*v/(n*length),
          a[2]+t*dz+v*n/length,color,.7-.33*Math.sin(angle));
      });
      ball(...a,width/2,color); ball(...b,width/2,color);
    }
    function ring(x,y,z,r,width,color) {
      surface(2*Math.PI*r*width,()=>{
        const a=random()*Math.PI*2, b=random()*Math.PI*2;
        const R=r+width*.5*Math.cos(b);
        point(x+R*Math.cos(a),y+R*Math.sin(a),z+width*.5*Math.sin(b),color,.68-.35*Math.sin(b));
      });
    }
    // Revolve a profile of [height, radius] pairs around the vertical axis.
    function turned(profile,color) {
      for(let i=1;i<profile.length;i++){
        const [y,r]=profile[i-1], [Y,R]=profile[i];
        const slope=Math.atan2(R-r,Y-y);
        surface(Math.PI*(r+R)*Math.hypot(R-r,Y-y)*.55,()=>{
          const a=random()*Math.PI*2, t=random(), radius=r+(R-r)*t;
          const diffuse=Math.cos(a+.65)*Math.cos(slope)+Math.sin(slope)*.6;
          const specular=Math.pow(Math.max(0,Math.cos(a+.53)),22);
          point(radius*Math.sin(a),y+(Y-y)*t,-radius*Math.cos(a),color,
            .25+.51*Math.max(0,diffuse)+.48*specular);
        });
      }
    }
    function stud(x,y,z,r=4) {
      ball(x,y,z,r,dark);
      ball(x,y,z-r*.55,r*.57,steel);
    }
    function stand() {
      turned([[-2,76],[-10,76],[-18,68],[-23,36],[-29,26],[-29,0]],steel);
      turned([[-11,77],[-14,76]],orange);
      turned([[-27,26],[-37,22],[-46,13],[-87,13],[-96,22]],chalk);
      for(let i=0;i<3;i++)turned([[-48-i*5,15],[-50-i*5,15]],dark);
    }
    function star(cx,cy,z,r,color) {
      const corners=Array.from({length:10},(_,i)=>{
        const a=i*Math.PI/5, size=i%2?r*.46:r;
        return [cx+size*Math.sin(a),cy-size*Math.cos(a),z];
      });
      corners.forEach((a,i)=>rod(a,corners[(i+1)%10],4,color));
    }
    switch(id) {
      case "workstation": {
        // The screen and the keyboard share a hinge. Keep the display hollow
        // so the fine plot and glyphs retain contrast on both paper and ink.
        const rail=(x,y,z,w,h,thickness,color)=>{
          const corners=[ [x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z] ];
          corners.forEach((p,i)=>rod(p,corners[(i+1)%4],thickness,color));
        };
        rail(-137,-244,48,274,174,9,chalk);
        rail(-130,-236,43,260,155,2,steel);
        box(0,-76,46,267,10,8,steel);
        box(0,-240,41,26,4,4,dark);
        ball(0,-240,37,1.9,orange);
        // Terminal header and a price chart with volume below each candle.
        for(let k=0;k<3;k++)ball(-119+k*9,-227,39,2.7,k===0?orange:steel);
        box(0,-218,40,258,1.3,1,steel);
        for(let j=0;j<4;j++){
          for(let x=-119;x<116;x+=9)box(x,-201+j*24,41,4,1,1,.42);
        }
        // Equal-sized particle templates keep the density consistent when a
        // short candle grows. Each wick is separate so the body cannot hide it.
        for(let k=0;k<20;k++){
          const x=-114+12*k;
          partId=4; box(x,-160,35,7,14,3,chalk);
          partId=5; box(x,-171,36,1.8,8,1,chalk);
          partId=6; box(x,-149,36,1.8,8,1,chalk);
          partId=7; box(x,-95,39,7,14,2,steel);
        }
        partId=0;

        // Brushed deck, individual keys, trackpad, recessed front lip and ports.
        box(0,-61,-38,288,10,184,.36);
        box(0,-59,-130,288,6,3,chalk);
        box(0,-62,-132,54,4,2,dark);
        for(let k=0;k<3;k++)box(145,-61,24-18*k,2,4,10,dark);
        for(let row=0;row<6;row++){
          for(let k=0;k<15;k++){
            if(row===5 && k>=5 && k<=9)continue;
            partId=keyId(row,k);
            box((k-7)*17,-69,30-row*17,14,5,13,chalk);
          }
        }
        partId=keyId(5,7);
        box(0,-69,-55,82,5,13,chalk);
        partId=0;
        box(0,-67,-96,91,2,51,steel);
        box(0,-69,-96,87,2,47,.36);

        // Sample real monospace glyphs once into the same 3D point cloud.
        function code(text,x,y,z,size,color){
          const glyphs=typeof OffscreenCanvas==="function" ? new OffscreenCanvas(512,72) : document.createElement("canvas");
          glyphs.width=512; glyphs.height=72;
          const pen=glyphs.getContext("2d");
          pen.font="bold "+(size*3)+"px monospace";
          pen.fillText(text,0,size*3);
          const mask=pen.getImageData(0,0,512,72).data;
          const lit=[];
          for(let i=0;i<mask.length;i+=4)if(mask[i+3]>98) lit.push(i/4);
          if(!lit.length)return;
          surface(lit.length/6,()=>{
            const p=lit[Math.floor(random()*lit.length)];
            point(x+(p%512)/3,y+(p>>9)/3,z+unit(),color,1);
          });
        }
        partId=1;
        code(snippet[0],-185,-321,-8,17,chalk);
        partId=8;
        code(snippet[1],-166,-306,-8,16,orange);
        partId=9;
        code(snippet[2],-185,-282,-8,16,steel);
        partId=10;
        box(-145,-273,-8,2.4,14,1,orange);
        partId=2;
        const line=[[45,-289,36],[67,-310,36],[91,-302,36],[115,-331,36],[137,-322,36],[164,-354,36]];
        line.forEach((p,i)=>{
          if(i)rod(line[i-1],p,3.4,orange);
          ball(...p,4.6,orange);
          const height=-271-p[1]-10;
          if(height>0)box(p[0],-271-height/2,38,9,height,3,steel);
        });
        partId=3;
        code("</>",-174,-172,-68,21,orange);
        break;
      }

      case "repomind": {
        const core=[0,-149,0];
        for (let i=0;i<7;i++){
          partId=i+1;
          const angle=i*2*Math.PI/7;
          const end=[134*Math.sin(angle),-149-123*Math.cos(angle),60*Math.sin(2*angle)];
          const edge = end.map((v,j)=>core[j]+(v-core[j])*.39);
          const tip = end.map((v,j)=>core[j]+(v-core[j])*.91);
          rod(edge,tip,7,i===2?orange:steel);
          ball(...end,22,i===2?orange:chalk);
        }
        // Socket rings, satellite branches and the central routing hub.
        for(let i=0;i<7;i++){
          partId=i+1;
          const q=i*Math.PI*2/7;
          const x=134*Math.sin(q), y=-149-123*Math.cos(q), z=60*Math.sin(2*q);
          ring(x,y,z,27,2,steel);
          const tip=[x+32*Math.cos(q),y+31*Math.sin(q),z-18];
          rod([x,y,z],tip,3,steel);
          ball(...tip,7,i%2?orange:chalk);
        }
        partId=8;
        ball(...core,56,orange);
        ring(0,-149,0,62,3,chalk);
        ring(0,-149,-55,22,5,dark);
        ball(0,-149,-55,14,chalk);
        break;
      }
      case "gharsetu":
        box(0,-10,0,300,18,216,steel);
        box(0,-98,0,222,164,156);
        box(70,-218,25,32,94,38,dark);
        // Two pitched tile planes and a solid front gable.
        surface(15800,()=>{
          const x=unit()*268,y=-284+Math.abs(x)*.84;
          point(x,y+(-170-y)*random(),-93,orange,.72);
        });
        surface(24500,()=>{
          const x=unit()*268,z=unit()*188;
          const seam=Math.abs(x)%13<1.4 || (z+100)%24<1.5;
          point(x,-284+Math.abs(x)*.84,z,orange,seam ? .29 : 1);
        });
        partId=1;
        box(0,-68,-82,52,100,10,dark);
        ball(15,-68,-91,4,orange);
        partId=2;
        for(const x of [-70,70]){
          box(x,-102,-84,49,55,10,dark);
          box(x,-102,-91,4,55,4);
          box(x,-102,-91,49,4,4);
        }
        partId=0;
        box(0,-24,-95,78,10,26);
        box(0,-17,-109,96,6,33);
        box(70,-269,25,45,12,49,steel);
        for(const sign of [-1,1]){
          rod([0,-284,-96],[sign*136,-171,-96],7,chalk);
          const x=sign*70;
          box(x,-70,-90,60,6,18,steel);
          box(x,-133,-88,58,5,14,orange);
          for(const side of [-1,1])box(x+side*26,-102,-87,4,60,11,steel);
          box(sign*29,-68,-87,5,105,12,steel);
        }
        box(0,-123,-89,65,7,15,steel);
        partId=1;
        box(0,-92,-89,34,30,6,steel);
        partId=0;
        ring(0,-207,-96,20,5,chalk);
        ball(0,-207,-95,17,dark);
        for(let i=0;i<7;i++)box(111,-49-i*15,0,3,2,151,dark);
        break;
      case "ashavani":
        stand();
        rod([-85,-196,0],[-85,-98,0],12,steel);
        rod([85,-196,0],[85,-98,0],12,steel);
        rod([-85,-98,0],[85,-98,0],12,steel);
        rod([0,-257,0],[0,-172,0],111,chalk);
        for(let i=0;i<9;i++){
          const y=-269+i*14;
          for(const sign of [-1,1]) {
            rod([sign*7,y,-56],[sign*37,y,-43],6,dark);
            rod([sign*37,y,-43],[sign*51,y,-23],6,dark);
          }
        }
        for(const sign of [-1,1]) {
          rod([sign*54,-193,0],[sign*85,-193,0],18,steel);
          ball(sign*85,-193,0,12,orange);
          stud(sign*85,-193,-11,6);
        }
        rod([0,-266,-56],[0,-148,-54],6,steel);
        ring(0,-140,-51,9,4,orange);
        for(const side of [-1,1]) for(let i=0;i<4;i++){
          partId=i+1;
          const x=side*(111+i*16), h=15+33*Math.abs(Math.sin(i+.5));
          rod([x,-185-h,0],[x,-185+h,0],7,orange);
        }
        break;
      case "cashfree-sarvam":
        box(0,-76,0,156,124,110);
        box(0,-75,-59,100,64,8,dark);
        for(let i=0;i<5;i++){
          partId=i+1;
          box(i*16-32,-75,-66,7,12+32*Math.abs(Math.sin(i+.7)),6,orange);
        }
        partId=0;
        box(0,-146,0,60,32,54,steel);
        box(0,-210,0,212,116,125);
        box(0,-209,-65,172,80,10,dark);
        partId=6;
        rod([0,-268,0],[0,-304,0],7,steel); ball(0,-310,0,13,orange);
        for(const side of [-1,1]) {
          partId=0;
          box(side*117,-207,0,22,66,66,orange);
          rod([side*94,-108,0],[side*123,-57,0],28,steel);
          ball(side*126,-49,0,22,chalk);
          box(side*45,-13,-12,60,24,112,dark);
        }
        for(const side of [-1,1]) {
          partId=7;
          ball(side*44,-209,-77,17,orange);
          ring(side*44,-209,-77,23,3,steel);
          ball(side*44-4,-214,-92,5,chalk);
          partId=0;
          ball(side*87,-107,-6,19,orange);
          for(const y of [-258,-162]) stud(side*97,y,-63);
          for(let i=0;i<4;i++)box(side*63,-90+i*10,-56,15,4,4,dark);
          box(side*45,-20,-69,48,6,5,orange);
        }
        rod([-12,-183,-73],[12,-183,-73],3,chalk);
        for(let i=0;i<3;i++) box(0,-141+i*6,0,67,3,59,dark);
        break;
      case "codeforces": {
        const nodes=ratingPoints();
        const last=nodes.length-1;
        // A topographic wire surface drops away behind the measured line.
        // The folds only affect the terrain, never the position of a score.
        function ridge(x,z) {
          const u=Math.max(0,Math.min(last,(x+151)*last/302));
          const k=Math.min(Math.floor(u),Math.max(0,last-1));
          const t=u-k;
          const height=-nodes[k].y*(1-t)-nodes[Math.min(k+1,last)].y*t-50;
          const fold=12*Math.sin(x*.039+z*.036)+5*Math.cos(x*.095-z*.07);
          const d=(z-14*Math.sin(x*.026)-10)/67;
          const edge=Math.min(1,(186-Math.abs(x))/38);
          return -13-(height+fold)*Math.exp(-d*d)*edge;
        }
        partId=20;
        for(let j=0;j<=34;j++) {
          const z=j*5-85;
          surface(520,()=>{
            const x=unit()*372;
            point(x,ridge(x,z)+unit()*1.3,z,j%6===0?chalk:steel,.55+.3*Math.cos(z*.025));
          });
        }
        for(let j=0;j<=62;j++) {
          const x=j*6-186;
          surface(210,()=>{
            const z=unit()*170;
            point(x+unit(),ridge(x,z),z,steel,.51);
          });
        }
        partId=0;
        // Front and rear registration rails with graduations at the foot.
        for(const z of [-88,88])box(0,-9,z,376,2.4,3,chalk);
        for(const x of [-187,187])box(x,-9,0,3,2.4,176,chalk);
        for(let i=-18;i<=18;i++)box(i*10,-9,-91,2,2,i%3===0?16:6,steel);
        nodes.forEach(({x,y,z},i)=>{
          const r=last>5?6:10;
          partId=0;
          for(let v=-22;v>y+15;v-=11)box(x,v,z,2,5,2,steel);
          box(x,-10,-90,9,4,15,orange);
          if(i) {
            const prev=nodes[i-1];
            partId=10+i;
            rod([prev.x,prev.y,z],[x,y,z],6.5,orange);
          }
          partId=i+1;
          ball(x,y,z-4,r,i===last?orange:chalk);
          ring(x,y,z-5,r+5,2.2,i===last?orange:chalk);
          if(i===last) {
            // An inclined orbital halo distinguishes the latest result.
            surface(900,()=>{
              const a=random()*Math.PI*2;
              const u=(r+20)*Math.cos(a), v=(r+20)*Math.sin(a);
              point(x+u+unit(),y-.44*u+.35*v+unit(),z+.87*v,orange,1);
            });
          }
        });
        break;
      }
      case "worldquant": {
        const heights=chartHeights;
        box(0,-7,0,336,14,128,.28);
        heights.forEach((h,i)=>{
          partId=i+1;
          const x=i*46-138;
          box(x,-14-h/2,0,32,h,62,i===6?orange:chalk);
          box(x,-14-h,0,36,5,65,steel);
          for(let k=20;k<h-4;k+=20)box(x,-14-k,-32,31,2,3,steel);
          box(x-11,-14-h/2,-32,2,h,3,steel);
          box(x,-9,-65,25,4,4,orange);
          partId=i+8;
          const pt=[x,-55-h,-52];
          ball(...pt,8,orange);
          ring(...pt,12,2,steel);
          partId=i+14;
          if(i) rod([x-46,-55-heights[i-1],-52],pt,5,orange);
        });
        break;
      }
      case "digital-detective":
        box(-16,-157,48,190,242,10,steel);
        box(-24,-165,39,190,242,8,chalk);
        box(-30,-172,30,190,242,18);
        box(-70,-275,18,70,8,6,orange);
        for(let i=0;i<6;i++) box(7+i*8,-275,18,3,12,6,dark);
        for(let i=0;i<9;i++){
          partId=i+2;
          box(-43,-255+i*21,18,i%3?117:78,8,5,dark);
        }
        partId=1;
        rod([44,-105,-50],[137,-13,-50],27,orange);
        ring(-8,-160,-56,84,20,dark);
        ring(-8,-160,-66,78,5,orange);
        ring(-8,-160,-69,93,4,steel);
        for(let i=0;i<6;i++) {
          const x=74+i*10,y=-76+i*10;
          rod([x-9,y+9,-60],[x+9,y-9,-60],4,dark);
        }
        rod([44,-105,-50],[65,-84,-50],33,steel);
        break;
      case "llm-pipeline": {
        // Four token tiles feed a layered processor below the embedding cloud.
        for(let i=0;i<4;i++){
          partId=i+1;
          const x=(i-1.5)*57;
          box(x,-29,0,46,28,39,steel);
          box(x,-32,-3,46,25,40,chalk);
          for(let k=0;k<4;k++){
            box(x-12+k*8,-32,-24,4,5+((i*7+k*5)%12),2,(i+1)&(1<<k)?orange:dark);
          }
          rod([x,-46,0],[x*.69,-81,0],3,orange);
        }
        partId=5;
        for(let i=0;i<3;i++){
          const y=-79-i*13;
          box(0,y,0,159-i*15,8,76-i*9,i===1?orange:steel);
          for(let k=-6;k<=6;k++) box(k*9,y,-40+i*4,4,7,5,chalk);
        }
        for(let i=-2;i<=2;i++){
          rod([i*19,-111,0],[i*6,-169,0],3,i%2?steel:orange);
        }
        // Tilted orbits carry small groups of related sentence vectors.
        for(let i=0;i<3;i++){
          partId=6+i;
          const angle=(i-1)*.88, c=Math.cos(angle), s=Math.sin(angle);
          function orbit(a){
            const x=137*Math.cos(a), y=55*Math.sin(a);
            return [x*c-y*s,-212+x*s+y*c,-68*Math.sin(a)];
          }
          for(let k=0;k<72;k++){
            rod(orbit(k*Math.PI/36),orbit((k+1)*Math.PI/36),2.6,steel);
          }
          for(const side of [0,Math.PI]){
            const a=side+.45+i*.25;
            const node=orbit(a);
            ball(...node,11,chalk);
            for(const offset of [-.24,.24]) ball(...orbit(a+offset),5,orange);
            rod(node,[0,-212,0],1.6,steel);
          }
        }
        partId=9;
        ball(0,-212,0,29,orange);
        ring(0,-212,0,36,3,chalk);
        break;
      }
      case "journey":
        stand();
        partId=1;
        for(const side of [-1,1])ring(side*86,-204,10,45,14,orange);
        turned([[-82,20],[-101,28],[-118,52],[-146,78],[-176,92],
                [-221,98],[-257,99],[-263,104]],chalk);
        turned([[-255,103],[-262,108],[-268,104],[-268,88],[-251,86]],orange);
        turned([[-250,87],[-250,0]],dark);
        turned([[-113,49],[-120,59]],orange);
        partId=2;
        ring(0,-199,-96,37,6,orange);
        star(0,-199,-100,26,dark);
        break;
      case "lab": {
        // Material IDs 2–6 map to skills in display order. Tag the surfaces
        // before sampling so the labels survive depth testing and sorting.
        box(0,-149,0,270,306,7,.13);
        for(const x of [-125,125]) {
          box(x,-149,-4,1.4,298,1,steel);
          for(const y of [-290,-146,-7])ring(x,y,-6,4,2.6,chalk);
        }
        for(const y of [-297,-2])box(0,y,-4,254,1.4,1,steel);
        // Copper traces fan out from the processor and chipset.
        for(let i=0;i<9;i++){
          const x=-62+i*7;
          rod([x,-167,-5],[x,-146+i*2,-5],1.4,steel);
          rod([x,-146+i*2,-5],[x+48,-98+i*2,-5],1.4,steel);
          rod([x+48,-98+i*2,-5],[x+48,-26,-5],1.4,steel);
          rod([12,-245+i*8,-5],[53,-268+i*8,-5],1.6,steel);
          rod([-98,-275+i*14,-5],[-60,-263+i*14,-5],1.3,chalk);
        }
        // Power delivery, headers and cylindrical capacitors.
        for(let i=0;i<9;i++){
          box(-66+i*12,-279,-12,9,15,14,steel);
          box(-66+i*12,-280,-20,6,10,2,chalk);
          ball(-68+i*12,-263,-10,3.8,chalk);
          box(-77,-246+i*13,-11,13,9,13,.45);
          ball(-90,-245+i*13,-12,4,steel);
        }
        for(let i=0;i<15;i++){
          box(-106+i*12,-16,-8,8,10,7,.38);
          box(-106+i*12,-16,-13,3,6,4,chalk);
        }
        for(let j=0;j<3;j++)box(102,-112+j*24,-13,31,17,18,steel);
        component=2; // CPU package, socket and retaining arm
        box(-20,-209,-10,96,96,10,.52);
        box(-20,-209,-17,85,85,6,.12);
        box(-20,-209,-24,67,67,10,chalk);
        box(-20,-209,-30,53,53,3,.64);
        rod([24,-252,-23],[24,-159,-23],3.5,chalk);
        for(let i=0;i<15;i++)for(const side of [-1,1]){
          box(-55+i*5,-209+side*37,-21,2,5,3,chalk);
          box(-20+side*37,-244+i*5,-21,5,2,3,chalk);
        }
        component=3; // Memory modules
        for(let i=0;i<4;i++){
          const x=52+i*17;
          box(x,-217,-15,12,134,20,i%2?.5:chalk);
          box(x,-217,-26,5,124,3,.18);
          for(const y of [-283,-151])box(x,y,-23,13,9,11,chalk);
          for(let j=0;j<8;j++)box(x,-271+15*j,-28,3,9,2,steel);
        }
        component=4; // PCI Express slots
        for(let j=0;j<4;j++){
          const y=-128+j*26, width=j===1?79:141;
          const x=-99+width/2;
          box(x,y,-12,width,13,14,chalk);
          box(x,y,-20,width-7,6,2,dark);
          for(let i=0;i<width-12;i+=5)box(-93+i,y,-22,1.4,4,2,steel);
          box(x+width/2,y,-20,9,15,6,steel);
        }
        component=5; // Rear I/O bank
        for(let i=0;i<5;i++){
          const y=-269+i*37;
          box(-119,y,-19,33,29,32,chalk);
          for(const dy of [-6,6]){
            box(-119,y+dy,-36,23,9,3,dark);
            box(-119,y+dy,-38,16,2,2,steel);
          }
        }
        component=6; // Chipset with a finned heatsink and coin cell
        box(80,-51,-12,63,62,12,.4);
        for(let j=0;j<8;j++)box(55+7*j,-51,-23,4,54,14,chalk);
        ball(62,-112,-9,16,steel);
        ring(62,-112,-17,16,3,chalk);
        component=0;
        break;
      }
      case "archive":
        box(0,-115,48,296,204,9,orange);
        box(-85,-232,48,126,38,9,orange);
        for(let i=0;i<3;i++){
          partId=i+1;
          box(0,-117+i*13,30-i*30,267,180,10);
        }
        partId=0;
        box(0,-84,-63,296,160,13,orange);
        box(0,-100,-75,105,40,5);
        box(0,-106,-80,71,5,3,dark);
        box(-11,-94,-80,49,4,3,steel);
        for(const side of [-1,1]){
          stud(side*132,-146,-71);
          stud(side*132,-21,-71);
        }
        for(let i=0;i<3;i++) {
          partId=i+4;
          box(i*84-84,-209+i*18,29-i*30,69,26,12,i===1?orange:steel);
          box(i*84-84,-209+i*18,21-i*30,41,4,4,dark);
        }
        partId=0;
        for(let i=0;i<22;i++) box(i*12-127,-18,-71,6,2,4,dark);
        break;
      case "contact":
        partId=1;
        box(0,-123,0,306,190,30);
        for(const side of [-1,1]){
          rod([side*144,-210,-22],[0,-102,-22],6,dark);
          rod([side*144,-36,-22],[side*48,-130,-22],4,steel);
        }
        for(let i=0;i<23;i++)for(const y of [-208,-38])
          box(i*12-132,y,-18,8,4,5,i%2?steel:orange);
        for(let i=0;i<13;i++)for(const x of [-144,144])
          box(x,-195+i*12,-18,4,8,5,i%2?steel:orange);
        partId=2;
        ball(0,-102,-38,29,orange);
        ring(0,-102,-55,25,4,steel);
        star(0,-102,-66,16,chalk);
    }
    // Stratified sampling keeps thin wires and narrow details represented.
    let previous=0;
    for(const part of candidates) {
      component=part.component;
      partId=part.partId;
      const samples=Math.ceil((part.end-previous)*850000/area);
      for(let i=0;i<samples;i++) part.sample();
      previous=part.end;
    }
    // Reject stray samples seen through tiny holes between nearer surfaces.
    // Otherwise these show up as ghost edges when the camera turns.
    let kept=0;
    for(const k of cells) {
      const limit=depth[k]-5;
      const nearer=(depth[k-1]<limit)+(depth[k+1]<limit)
        +(depth[k-1024]<limit)+(depth[k+1024]<limit);
      if(nearer<2) cells[kept++]=k;
    }
    cells.length=kept;
    const codes=new Uint32Array(depth.length);
    for(const key of cells) codes[key]=spread(key&1023) | (spread(key>>10)<<1);
    cells.sort((a,b)=>codes[a]-codes[b]);
    const result=new Float32Array(count*stride);
    for(let i=0;i<count;i++) {
      const k=cells[Math.floor((i+random())*cells.length/count)]*stride;
      const j=i*stride;
      for(let axis=0;axis<3;axis++) result[j+axis]=points[k+axis]+unit()*.82;
      result[j+3]=points[k+3]*(.55+.58*random());
      result[j+4]=points[k+4];
      result[j+5]=points[k+5];
    }
    return result;
  }
  function get(id) {
    if(!cache.has(id)) cache.set(id,build(id));
    return cache.get(id);
  }
  return {get,count,stride,cache,chartHeights,ratingPoints,snippet,keyBase,keyId};
}
const sculpture=createSculptures(codeforces.ratings);

// Draw each persistent particle once per frame. A seeded curved path gives
// the same position in either scroll direction, including mid-transition.
function makeCloud() {
  const {get,count,stride}=sculpture;
  const bitmap=document.createElement("canvas");
  const size=bitmap.width=bitmap.height=640;
  const ctx=bitmap.getContext("2d");
  const pixels=ctx.createImageData(size,size);
  const rgba=pixels.data;
  const wave=new Float32Array(2048);
  for(let i=0;i<wave.length;i++) wave[i]=Math.sin(i*Math.PI/1024);
  // Bilinear splats spread light over neighbours for subpixel motion.
  function splat(p,r,g,b,alpha) {
    if(alpha<=0) return;
    if(alpha>rgba[p+3]*.35) {
      rgba[p]=r;
      rgba[p+1]=g;
      rgba[p+2]=b;
    }
    rgba[p+3]+=alpha;
  }
  const highlights=new Float32Array([1,0,0,0,0]);
  let selected=0;
  window.addEventListener("skillchange",event=>{selected=event.detail;});
  const smooth=t=>t*t*(3-2*t);
  // Track local grain displacement separately from the camera. A moving cursor
  // pushes particles outwards and drags them slightly before they spring back.
  const pushX=new Float32Array(count), pushY=new Float32Array(count);
  // Sample the same projection used for drawing, before cursor scatter.
  // This keeps small contacts selectable even when grains move apart.
  const contacts=new Uint8Array(size*size);
  let boardPickable=false;
  function pick(x,y,radius) {
    const u=320+x*1.36, v=510+y*1.36;
    const r=Math.min(26,radius*1.36);
    // Use the rendered alpha for every model, including dark surfaces.
    // Component contacts also cover the gaps created by cursor scatter.
    let nearest=r*r, component=-1, hit=false;
    const right=Math.min(size-1,Math.ceil(u+r)), bottom=Math.min(size-1,Math.ceil(v+r));
    for(let row=Math.max(0,Math.floor(v-r));row<=bottom;row++){
      for(let col=Math.max(0,Math.floor(u-r));col<=right;col++){
        const pixel=row*size+col;
        const tag=boardPickable ? contacts[pixel] : 0;
        if(!tag && !rgba[pixel*4+3])continue;
        const distance=(col-u)**2+(row-v)**2;
        if(distance>=nearest)continue;
        hit=true;
        if(!boardPickable)return {hit,component};
        if(tag){nearest=distance;component=tag-2;}
      }
    }
    return {hit,component};
  }
  // One transform per moving part, shared by all its particles. Part zero
  // stays anchored. Values are offsets from the original mesh.
  const parts=Array.from({length:21},()=>({x:0,y:0,z:0,sx:0,sy:0,slope:0,shine:0}));
  function react(signal, strength) {
    const {model,time,beats,levels}=signal;
    for(const p of parts)p.x=p.y=p.z=p.sx=p.sy=p.slope=p.shine=0;
    function hit(start,length=.18) {
      const phase=(time-start)/length;
      return phase>0 && phase<1 ? Math.sin(Math.PI*Math.sqrt(phase))**2*strength : 0;
    }
    function stretch(id,pivot,amount) {
      parts[id].sy=amount;
      parts[id].y=-pivot*amount;
    }
    switch(model) {
      case "workstation":
        parts[1].shine=hit(.04,.22);
        parts[2].shine=hit(.112,.26);
        parts[3].shine=hit(.184,.22);
        break;
      case "repomind":
        // Send the central pulse down each spoke in note order.
        for(let i=0;i<8;i++){
          const p=parts[i+1], a=hit(i===7?0:beats[i]);
          p.sx=.078*a;
          stretch(i+1,-149,p.sx);
          p.shine=a;
        }
        break;
      case "gharsetu": {
        const knock=hit(beats[0],.12)+hit(beats[1],.12);
        parts[1].z=-10*knock;
        parts[1].shine=knock;
        parts[2].shine=.55*knock;
        break;
      }
      case "ashavani":
        // Mirrored level meters with a ripple travelling out from the mic.
        for(let i=0;i<4;i++){
          const wave=.5+.5*Math.sin(39*time-i*1.4);
          stretch(i+1,-185,strength*(1.1*wave+.5*levels[i]-.36));
          parts[i+1].shine=strength*wave;
        }
        break;
      case "cashfree-sarvam": {
        const answer=hit(beats[0]) - hit(beats[1]) + hit(beats[2]);
        for(let i=0;i<5;i++)stretch(i+1,-75,.55*answer*Math.cos(2*i));
        parts[6].x=10*answer;
        parts[7].x=4*answer;
        parts[7].shine=Math.abs(answer);
        break;
      }
      case "codeforces":
        for(let i=0;i<beats.length;i++) {
          const pop=hit(beats[i],.28);
          parts[i+1].z=-20*pop;
          parts[i+1].shine=1.6*pop;
          if(i)parts[10+i].shine=hit(beats[i-1],.22);
        }
        break;
      case "worldquant":
        // Scale each bar about the baseline. Move the markers rigidly and
        // interpolate the line segment between each pair of lifted endpoints.
        for(let i=0;i<7;i++){
          const bounce=hit(beats[i],.215);
          const lift=-25*bounce;
          stretch(i+1,-14,-lift/sculpture.chartHeights[i]);
          parts[i+1].shine=bounce;
          parts[i+8].y=lift;
          if(i){
            const link=parts[i+14];
            link.slope=(lift-parts[i+7].y)/46;
            link.y=lift-link.slope*(i*46-138);
          }
        }
        break;
      case "digital-detective":
        // Sweep a highlight through the printed rows and flash the lens.
        for(let i=0;i<9;i++){
          const scan=hit(i*.022,.106);
          parts[i+2].shine=scan;
          parts[i+2].z=-7*scan;
        }
        parts[1].shine=hit(.17,.23);
        break;
      case "llm-pipeline":
        for(let i=0;i<9;i++){
          const pulse=hit(beats[i],i===8 ? .32 : .16);
          const part=parts[i+1];
          part.shine=1.4*pulse;
          if(i<5) part.y=-7*pulse;
          else {
            part.sx=.07*pulse;
            stretch(i+1,-212,part.sx);
          }
        }
        break;
      case "journey":
        // Let the trophy resonate around its stem, leaving the stand fixed.
        parts[1].sx=.047*strength*Math.sin(time*56);
        parts[2].z=-8*hit(.138);
        parts[2].shine=strength;
        break;
      case "lab":
        for(let i=0;i<5;i++){
          const flash=time<.5 ? hit(beats[i],.155) : strength*highlights[i];
          parts[i+1].shine=flash;
          parts[i+1].z=-8*flash;
        }
        break;
      case "archive":
        for(let i=0;i<3;i++){
          const flip=hit(beats[i],.235);
          // Keep the exposed sheet edges together while the tabs fan out.
          for(let j=1;j<=3;j++)parts[j].y-=5*flip;
          parts[i+4].y=-14*flip;
          parts[i+4].slope=(i-1)*.052*flip;
          parts[i+4].shine=flip;
        }
        for(let i=4;i<=6;i++)parts[i].y+=parts[1].y;
        break;
      case "contact":
        for(const p of [parts[1],parts[2]]){
          p.y=-17*hit(0,.4);
          p.x=10*hit(0,.4);
          p.slope=-.045*hit(0,.36);
        }
        parts[2].shine=hit(beats[0])+hit(beats[1]);
        parts[2].z=-9*parts[2].shine;
        break;
    }
  }
  // Synthetic intraday tape. Each candle opens at the previous close.
  // Fixed sample paths keep scroll reversals and low frame rates consistent.
  const prices=[10,22,16,24,39,27,31,49,54,43,48,35,26,44,54,68,57,63,79,74,
    88,72,81,60,67,50,58,40,47,65,54,72,61,47,33,44,27,20,34,41,24,30,18,26];
  const tape=prices.map((open,i)=>{
    const close=prices[(i+1)%prices.length];
    const turn=i%2 ? -1 : 1;
    const ticks=[open,open+turn*5,open-turn*4,(open+close)/2,
      close+turn*6,close-turn*5,close+turn*2,close];
    return {ticks,volume:6+(i*13%16)};
  });
  const candles=Array.from({length:20},()=>({}));
  function updateTape(ms){
    const now=ms/1580, bar=Math.floor(now), age=now-bar;
    const shift=smooth(Math.min(1,age*4));
    for(let k=0;k<candles.length;k++){
      const j=(k+20-bar%20)%20;
      const latest=j===19;
      const recycled=latest && shift<.5;
      const column=recycled ? -1 : j;
      const {ticks,volume}=tape[(column+bar+tape.length)%tape.length];
      const progress=latest && !recycled ? age : 1;
      const step=progress*(ticks.length-1);
      const n=Math.min(ticks.length-2,Math.floor(step));
      const open=ticks[0], close=ticks[n]+smooth(step-n)*(ticks[n+1]-ticks[n]);
      let high=close,low=close;
      for(let h=0;h<=n;h++){
        high=Math.max(high,ticks[h]);
        low=Math.min(low,ticks[h]);
      }
      // Recycle the oldest group while it is invisible at the screen edge.
      const c=candles[k];
      c.dx=12*(column+1-shift-k);
      c.alpha=latest ? Math.abs(2*shift-1) : 1;
      const top=-119-Math.max(open,close), bottom=-119-Math.min(open,close);
      c.body=Math.max(1.8,bottom-top);
      c.y=(top+bottom)/2;
      c.upper=Math.max(0,top+119+high);
      c.lower=Math.max(0,-119-low-bottom);
      c.volume=volume*(.14+.86*progress);
      c.accent=close>=open ? 1 : 0;
    }
  }

  // Type both Python lines, then hold at the prompt before starting over.
  const {snippet,keyId,keyBase}=sculpture;
  const keyCodes=new Map();
  for(const [row,letters] of [[1,"1234567890"],[2,"qwertyuiop"],[3,"asdfghjkl;"],[4,"zxcvbnm,."]]){
    [...letters].forEach((letter,i)=>keyCodes.set(letter,keyId(row,i+1)));
  }
  keyCodes.set(" ",keyId(5,7));
  const shifted={"(":"9",")":"0",":":";",">":"."};
  const lights=new Float32Array(90);
  // KeyboardEvent.code follows the physical position, including shifted symbols.
  const physicalKeys=new Map();
  for(const [symbol,id] of keyCodes){
    if(/[a-z]/.test(symbol)) physicalKeys.set("Key"+symbol.toUpperCase(),id);
    if(/[0-9]/.test(symbol)) physicalKeys.set("Digit"+symbol,id);
  }
  const extraKeys=[
    [1,0,"Backquote"],[1,11,"Minus","Equal","Backspace"],
    [2,11,"BracketLeft","BracketRight","Backslash"],
    [3,10,"Semicolon","Quote","Enter"],
    [4,8,"Comma","Period","Slash"],[5,7,"Space"]
  ];
  for(const [row,start,...codes] of extraKeys){
    codes.forEach((code,i)=>physicalKeys.set(code,keyId(row,start+i)));
  }
  const manualLights=new Float64Array(lights.length);
  let resumeAt=0, lastStroke=-1, pausedAt=0;
  const strengthAt=age=>1-smooth(Math.min(1,Math.max(0,(age-65)/120)));
  // Keep only the visible two rows in memory. Sample their ink on each edit,
  // then let the existing 3D glyph particles carry it through the scene.
  const typed=[], columns=17;
  let glyphMask, typedPixels=[], typedCaret;
  function clearTyped(){
    typed.length=0;
    typedPixels=[];
    typedCaret=null;
    manualLights.fill(0);
    resumeAt=0;
  }
  function editText(key){
    if(key==="Backspace")typed.pop();
    else typed.push(key==="Enter" ? "\n" : key);
    let row=0,col=0,firstBreak=0;
    for(let i=0;i<typed.length;i++){
      if(typed[i]==="\n" || col===columns){
        if(!row)firstBreak=i+Number(typed[i]==="\n");
        row++;
        col=0;
      }
      if(typed[i]!=="\n")col++;
    }
    if(row>1){
      typed.splice(0,firstBreak);
      row--;
    }
    if(!glyphMask){
      const canvas=document.createElement("canvas");
      canvas.width=540;
      canvas.height=136;
      glyphMask=canvas.getContext("2d",{willReadFrequently:true});
      glyphMask.font="bold 48px monospace";
    }
    const pen=glyphMask;
    pen.clearRect(0,0,540,136);
    let x=0,y=48;
    for(const ch of typed){
      if(ch==="\n" || x===columns){
        x=0;
        y+=66;
      }
      if(ch!=="\n")pen.fillText(ch,30*x++,y,30);
    }
    const pixels=pen.getImageData(0,0,540,136).data;
    pen.clearRect(0,0,540,136);
    typedPixels=[];
    for(let i=3;i<pixels.length;i+=4)if(pixels[i]>90)typedPixels.push(i>>2);
    typedCaret={x:-184+col*10,y:-313+row*22,blink:true,opacity:1};
  }
  function pressKey(code,shift,key){
    if(key!=="Backspace" && key!=="Enter" && [...key].length!==1)return false;
    const id=physicalKeys.get(code);
    const now=performance.now();
    const continuing=now<resumeAt;
    if(!continuing)clearTyped();
    editText(key);
    if(id!==undefined)manualLights[id-keyBase]=now+185;
    if(shift)manualLights[keyId(4,0)-keyBase]=now+185;
    resumeAt=now+1500;
    pausedAt=typingTime;
    // The sound handler only needs a tap, never the user's typed content.
    window.dispatchEvent(new CustomEvent("workstationkey",{detail:{manual:true}}));
    return continuing ? "continue" : "start";
  }
  const lines=[
    {x:-185,y:-312,width:10.24,start:0},
    {x:-166,y:-297,width:9.63,start:1470},
    {x:-185,y:-273,width:9.63,start:3120}
  ];
  function typeCode(ms,animate){
    const time=ms%7500;
    // Use the same frame and clock for glyph reveal, key travel and sound.
    lights.fill(0);
    for(let i=0;i<lines.length;i++){
      const line=lines[i], text=snippet[i];
      const letters=Math.max(0,Math.min(text.length,Math.floor((time-line.start)/96)));
      line.end=line.x+letters*line.width;
      if(!animate || !letters)continue;
      for(let n=letters;n>0;n--){
        const stroke=line.start+n*96;
        const age=time-stroke;
        if(age>=185 || ms-age<=pausedAt)break;
        const ch=text[n-1], key=keyCodes.get(shifted[ch] || ch);
        const strength=strengthAt(age);
        lights[key-keyBase]=Math.max(lights[key-keyBase],strength);
        if(shifted[ch]) lights[keyId(4,0)-keyBase]=Math.max(lights[keyId(4,0)-keyBase],strength*.85);
        if(n===letters && age<96 && stroke!==lastStroke){
          lastStroke=stroke;
          window.dispatchEvent(new CustomEvent("workstationkey",{detail:{key}}));
        }
      }
    }
    const active=time<1470?lines[0]:time<3120?lines[1]:lines[2];
    return {x:active.end+(time>3420?9:1),y:active.y,
      blink:time<3420 || Math.floor(time/480)%2===0,
      opacity:1-smooth(Math.max(0,(time-7100)/400))};
  }

  // Hold the current glyphs and candle positions during a morph. Resume
  // from that same frame on return, even after a long stay in another scene.
  let deskTime=0, typingTime=0, previousClock;
  function render(target,from,to,progress,yaw,clock,mix,small,still,cursor,signal) {
    const a=get(from);
    rgba.fill(0);

    const t=smooth(Math.min(1,Math.max(0,(progress-.16)/.68)));
    const b=t===0?a:get(to);
    const board=from==="lab" || to==="lab";
    boardPickable=(from==="lab" && t===0) || (to==="lab" && t===1);
    if(boardPickable)contacts.fill(0);
    if(board){
      const ease=still?1:1-Math.exp(-cursor.dt*16);
      for(let j=0;j<highlights.length;j++)
        highlights[j]+=((j===selected?1:0)-highlights[j])*ease;
    }
    const intro=from==="workstation"?1-t:0;
    const motion=still?0:1;
    const now=performance.now();
    if(resumeAt && now>=resumeAt){
      if(typingTime%7500>=3420)typingTime+=7500-typingTime%7500;
      clearTyped();
    }
    const manual=intro>0 && now<resumeAt;
    if(!still && intro===1 && previousClock!==undefined){
      const dt=Math.min(100,Math.max(0,clock-previousClock));
      deskTime+=dt;
      if(!manual)typingTime+=dt;
    }
    previousClock=clock;
    if(intro)updateTape(still?1100:deskTime);
    const caret=manual ? typedCaret : intro ? typeCode(still?3500:typingTime,!still && intro===1) : null;
    if(manual){
      lights.fill(0);
      for(let k=0;k<lights.length;k++){
        if(manualLights[k]>now)lights[k]=still ? 1 : strengthAt(now+185-manualLights[k]);
      }
    }
    const angle=yaw+motion*cursor.turn*(1-.6*intro);
    const tilt=motion*cursor.tilt;
    const c=Math.cos(angle), s=Math.sin(angle), pitch=.255+.155*intro;
    const floatY=motion*intro*5*Math.sin(clock*.00155);
    const ct=Math.cos(tilt), st=Math.sin(tilt);
    const swell=4*t*(1-t);
    const tick=Math.floor(clock*.082);
    const amount=small?66000:count;
    const pulse=signal ? motion*signal.level : 0;
    // A sound belongs to one endpoint. Fade its movement out before
    // particles lose their part identities in the middle of a morph.
    const model=signal && signal.model;
    const presence=model===from ? 1-t : model===to ? t : 0;
    const strength=pulse*smooth(Math.max(0,2*presence-1));
    const mesh=strength>0 ? (model===from?a:b) : null;
    if(mesh)react(signal,strength);
    // Sweep a narrow crest from the first marker to the last on the audio clock.
    const trace=mesh && model==="codeforces";
    const crest=trace ? -151+302*signal.time/(signal.beats.at(-1)||.24) : 0;
    // Ease the orbit motion out before particles change their group IDs.
    const cloud=from==="llm-pipeline" ? a : to==="llm-pipeline" ? b : null;
    const weight=cloud && motion ? smooth(Math.max(0,cloud===a ? 1-2*t : 2*t-1)) : 0;
    const spin=weight ? .48*Math.sin(clock*.00067)*weight : 0;
    const cosSpin=Math.cos(spin), sinSpin=Math.sin(spin);
    const energy=(small?1.55:1)*(770-275*mix)*(1+.14*pulse);
    const base=248-235*mix;
    const heat=4*mix*(1-mix);
    const radius=small?66:48;
    const falloff=1/(radius*radius);
    const force=cursor.force;
    const attack=1-Math.exp(-cursor.dt*30);
    const settle=Math.exp(-cursor.dt*8);
    const dragX=Math.max(-9,Math.min(9,cursor.dx*.48));
    const dragY=Math.max(-9,Math.min(9,cursor.dy*.48));
    let typedSample=0;
    for(let k=0;k<amount;k++) {
      const slot=small?Math.floor(k*count/amount):k;
      const i=slot*stride;
      const phase=Math.imul(1+i,1597334677)>>>0;
      const offset=(phase>>>21)-1024;
      const f=t+swell*offset*.000115;
      const arc=swell*(7+((phase>>>11)&31));
      const drift=motion*((phase&63)===0?3.3:.33);
      let x=a[i]+(b[i]-a[i])*f + wave[phase&2047]*arc
        + wave[(tick+phase)&2047]*drift;
      let y=a[i+1]+(b[i+1]-a[i+1])*f + wave[(phase>>>10)&2047]*arc*.82
        + wave[(tick*2+offset)&2047]*drift;
      let z=a[i+2]+(b[i+2]-a[i+2])*f + wave[(phase>>>19)&2047]*arc*1.8;
      if(spin && cloud[i+5]>=6){
        const ox=x;
        x=x*cosSpin-z*sinSpin;
        z=ox*sinSpin+z*cosSpin;
      }
      // Modify only the workstation endpoint. At the end of the morph every
      // particle has exactly the position and opacity of the next model.
      const id=intro ? a[i+5] : 0;
      let visibility=1, ink=a[i+4], keyLight=0;
      if(id>=keyBase){
        const press=lights[id-keyBase];
        keyLight=press*(1-f);
        ink+=press*(1-ink);
        if(!still)y+=2.8*press*(1-f);
      }else if(id>=4 && id<=7){
        const bar=candles[Math.round((a[i]+114)/12)];
        let liveY;
        if(id===4) liveY=bar.y+(a[i+1]+160)*bar.body/14;
        if(id===5) liveY=bar.y-bar.body/2+(a[i+1]+167)*bar.upper/8;
        if(id===6) liveY=bar.y+bar.body/2+(a[i+1]+153)*bar.lower/8;
        if(id===7) liveY=-88+(a[i+1]+88)*bar.volume/14;
        x+=bar.dx*(1-f);
        y+=(liveY-a[i+1])*(1-f);
        visibility=bar.alpha;
        ink=id===7 ? 0 : bar.accent;
      }else if(id===10){
        x+=(caret.x+145)*(1-f);
        y+=(caret.y+273)*(1-f);
        visibility=still || caret.blink ? caret.opacity : 0;
      }else if(id===1 || id===8 || id===9){
        if(manual){
          if(typedPixels.length){
            // Even coverage at both desktop and mobile particle counts.
            typedSample=(typedSample+.61803398875)%1;
            const pixel=typedPixels[Math.floor(typedSample*typedPixels.length)];
            const py=Math.floor(pixel/540);
            x+=(-185+(pixel%540)/3-a[i])*(1-f);
            y+=(-323+py/3-a[i+1])*(1-f);
            ink=py>=66 ? 1 : 0;
          }else visibility=0;
        }else{
          const line=lines[id===1?0:id-7];
          visibility=a[i]<line.end ? caret.opacity : 0;
        }
      }
      let shine=0;
      if(mesh){
        const tag=mesh[i+5];
        const part=parts[model==="workstation" && tag>=8 ? (tag>=keyBase ? 0 : 1) : tag];
        y+=part.y+part.sy*y+part.slope*x;
        x+=part.x+part.sx*x;
        z+=part.z;
        shine=part.shine;
        if(trace && mesh[i+5]===20) {
          const distance=(x-crest)/48;
          const wave=Math.max(0,1-distance*distance)*strength;
          y-=wave*9;
          shine=wave*1.7;
        }
      }
      const depth=x*s+z*c;
      if(id && (id<4 || (id>=8 && id<keyBase))) y+=id===2 ? -floatY : floatY;
      x=x*c-z*s;
      y+=(y+191)*(ct-1)-depth*st-pitch*depth;
      if(boardPickable){
        const tag=t===0?a[i+4]:b[i+4];
        if(tag>=2)contacts[Math.floor(510+y*1.36)*size+Math.floor(320+x*1.36)]=tag;
      }
      let glow=0;
      if(motion>0) {
        const rx=x-cursor.x, ry=y-cursor.y;
        const proximity=1-(rx*rx+ry*ry)*falloff;
        let ox=pushX[slot]*settle, oy=pushY[slot]*settle;
        if(proximity>0 && force>.002) {
          // Let fine grains peel away while retaining the model’s contours.
          const response=(phase&7)<3 ? 1 : .085;
          const power=force*proximity*proximity*response;
          const scatter=power*(.30+((phase>>>8)&255)/223);
          ox+=attack*((rx-.32*ry)*scatter+dragX*power-ox);
          oy+=attack*((ry+.32*rx)*scatter+dragY*power-oy);
        }
        pushX[slot]=ox; pushY[slot]=oy;
        x+=motion*ox; y+=motion*oy;
        glow=motion*Math.min(1,(Math.abs(ox)+Math.abs(oy))*.064);
      }
      const u=320+x*1.36;
      const v=510+y*1.36;
      if(u<0||u>=size-1||v<0||v>=size-1) continue;
      const p=((v|0)*size+(u|0))*4;
      const startTag=ink, endTag=b[i+4];
      const startAccent=board && startTag>=2 ? highlights[startTag-2] : startTag;
      const endAccent=board && endTag>=2 ? highlights[endTag-2] : endTag;
      const material=endAccent*f+startAccent*(1-f);
      const tint=material+(1-2*material)*glow*.68;
      const accent=tint+(1-tint)*Math.min(1,shine)*.72;
      const lightShift=1+.22*(s+.31)*x/135;
      const luminance=(a[i+3]+(b[i+3]-a[i+3])*f)*lightShift;
      const opacity=(visibility+(1-visibility)*f)*energy*.34*(luminance+.23*swell+.16*accent+glow*.17+shine*.29);
      const r=base+(7+180*mix)*accent+110*heat;
      const g=base+(-122+169*mix)*accent-58*heat-32*keyLight;
      const blue=base-214*(1-mix)*accent-125*heat-32*keyLight;
      const dx=u-(u|0), dy=v-(v|0);
      splat(p,r,g,blue,opacity*(1-dx)*(1-dy));
      splat(p+4,r,g,blue,opacity*dx*(1-dy));
      splat(p+size*4,r,g,blue,opacity*(1-dx)*dy);
      splat(p+size*4+4,r,g,blue,opacity*dx*dy);
    }
    ctx.putImageData(pixels,0,0);
    target.drawImage(bitmap,-320/1.36,-510/1.36,size/1.36,size/1.36);
    const chart=from==="codeforces"?1-t:to==="codeforces"?t:0;
    if(chart>.78) {
      const nodes=sculpture.ratingPoints();
      const scale=target.getTransform().a/Math.min(window.devicePixelRatio||1,2);
      const font=Math.max(15,12/scale);
      const orange=mix>.5?"#a53400":"#ff974f";
      const ink=mix>.5?"#171719":"#fcfaf5";
      const paper=mix>.5?"#f5f4ee":"#09090b";
      const projected=nodes.map(({x,y,z,rating},i)=>{
        if(trace)z+=parts[i+1].z;
        const depth=x*s+z*c;
        return {px:x*c-z*s,py:(y+191)*ct-191-depth*(st+pitch),rating};
      });
      let hover=-1;
      if(!still && cursor.active && chart>.98) {
        let closest=Math.max(26,22/scale);
        projected.forEach(({px,py},i)=>{
          const distance=Math.hypot(cursor.x-px,cursor.y-py);
          if(distance<closest){closest=distance;hover=i;}
        });
      }
      target.save();
      target.globalAlpha*=smooth((chart-.78)/.22);
      target.textAlign="center";
      target.font="bold "+font+"px monospace";
      projected.forEach(({px,py,rating},i)=>{
        const last=i===nodes.length-1;
        if(i!==hover && !last && i && nodes.length>(small?4:6))return;
        const y=py-(last?33:26);
        target.lineWidth=4;
        target.strokeStyle=paper;
        target.strokeText(String(rating),px,y);
        target.fillStyle=last||i===hover?orange:ink;
        target.fillText(String(rating),px,y);
      });
      if(hover>=0) {
        const {px,py}=projected[hover];
        const label=codeforces.contestLabel?.(hover) ?? String(projected[hover].rating);
        target.font="bold "+font*.91+"px monospace";
        const width=target.measureText(label).width+font*1.6;
        const x=Math.min(224-width/2,Math.max(-224+width/2,px));
        const y=py-42-1.75*font;
        target.fillStyle=orange;
        target.beginPath();
        target.roundRect(x-width/2,y,width,1.7*font,font*.35);
        target.fill();
        target.fillStyle=paper;
        target.fillText(label,x,y+1.13*font);
      }
      target.restore();
    }
    return t;
  }
  return {render,pick,pressKey,clearTyped};
}
