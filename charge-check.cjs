const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},brush=new Proxy({},{get:(_,key)=>key==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const element=()=>({classList:{toggle:noop},getContext:()=>brush,setPointerCapture:noop,getBoundingClientRect:()=>({width:1200,height:800,left:0,top:0})});
const elements={},document={body:element(),querySelector:element,querySelectorAll:()=>[],createElement:element,getElementById:key=>elements[key]??=element()};
const page=fs.readFileSync(process.argv[2]||'ABF-v0.12.1.html','utf8');
const baseline=page.includes('<small>v0.7</small>');
vm.runInNewContext(page.split('<script>')[1].split('</script>')[0]+`
const modern=typeof assaultSlots==="function";
function attempt(lane,slowMotion){
 reset();slow=slowMotion;if(typeof lens==='function'){
  const c=lens(),dx=lane-c.x,dy=360-c.y;
  const portrait=canvas.width===1080;
  if(portrait)canvas.getBoundingClientRect=()=>({width:360,height:640,left:0,top:0});
  const scale=portrait?1/3:1;
  canvas.onpointerdown({clientX:(portrait?180:600)+scale*c.zoom*(dx*Math.cos(tilt)-dy*Math.sin(tilt)),clientY:(portrait?320:400)+scale*c.zoom*depthScale*(dx*Math.sin(tilt)+dy*Math.cos(tilt))});
 }else canvas.onpointerdown({clientX:lane,clientY:320});
 assert(Math.abs(army.x-lane)<1e-6);assert.equal(army.soldiers.length,500);assert.equal(run.reds.length,480);
 $('charge').onclick();let clock=0,peak=0,held=false;
 const original=run.reds.map(person=>[person.x,person.y]);
 const home=army.soldiers.map(p=>({x:p.x,y:p.y-army.y}));
 const order=home.map((p,i)=>i).sort((a,b)=>home[a].y-home[b].y);
 let minSpeed=500,maxSpeed=0;
 let compression=0,spread=0,tailDelay=0;
 const fallen=new Map();
 const seen=new Set();
 while(run.phase!=='done'&&clock<10000){
  frame(clock);clock+=10;
  if(run.impact!==null&&run.breach===null)minSpeed=Math.min(minSpeed,run.speed);if(run.breach)maxSpeed=Math.max(maxSpeed,run.speed);
  let flying=0;
  for(const person of run.reds){
   const [left,top]=original[person.id];
   if(person.hit===null){assert(person.x===left&&(modern?person.y<=top&&person.y>=top-25:person.y===top)&&person.z===0);continue}
   if(!seen.has(person.id)){
    assert(army.soldiers.some(other=>Math.hypot(left-other.x,(person.fromY??top)-other.y)<=10.000001),'contact before launch');
    if(!seen.size)assert(top===384&&Math.abs(left-lane)<12,'tip strikes first');
    seen.add(person.id);
   }
   if(person.z>10)flying++;
   assert(Number.isFinite(person.x+person.y+person.z)&&person.z>=0);
  }
  assert.equal(seen.size,run.count);peak=Math.max(peak,flying);
  const front=order[0],back=order.at(-1);
  const offset=i=>army.soldiers[i].y-army.y-home[i].y;
  for(const p of army.soldiers)if(p.down){
   if(!fallen.has(p.id))fallen.set(p.id,JSON.stringify(p));
   assert.equal(JSON.stringify(p),fallen.get(p.id));
  }
  assert.equal(fallen.size,run.losses??0);
  if(!army.soldiers[front].down)compression=Math.max(compression,offset(front)-offset(back));
  if(offset(back)>1&&!tailDelay)tailDelay=time-run.impact;
  for(let j=0;j<order.length;j++){
   const i=order[j],p=army.soldiers[i],dx=Math.abs(p.x-home[i].x);
   assert(Number.isFinite(p.x+p.y)&&p.y>0&&p.y<800);
   if(run.impact===null)assert(Math.abs(offset(i))<(modern?1.76:1e-6)&&dx<1e-6,'no deformation before impact');
   if(j&&!modern&&!p.down&&!army.soldiers[order[j-1]].down)assert(p.y>=army.soldiers[order[j-1]].y-1e-6,'ranks must not cross');
   spread=Math.max(spread,dx);
  }
  if(!held&&flying>15){
   $('play').onclick();const snapshot=JSON.stringify([time,army,run]);frame(clock+100);
   assert.equal(JSON.stringify([time,army,run]),snapshot);$('play').onclick();held=true;
  }
 }
 assert.equal(run.phase,'done');assert(held&&peak>20&&run.count<run.reds.length);
 const halfGap=Math.min(...run.reds.map(person=>Math.abs(person.x-lane)));
 console.log(run.count,run.losses,peak,halfGap,minSpeed,maxSpeed);
 if(run.breach!==undefined)assert(minSpeed<150&&maxSpeed>350);
 assert(halfGap>170&&run.reds.every(person=>person.z===0),'gap after landing');
 assert(army.soldiers.every(person=>person.down||person.y<300&&person.y>0),'full passage');
 assert(army.soldiers.every((p,i)=>p.down||Math.abs(p.x-home[i].x)<1e-6&&Math.abs(offsetAtRest(p,i))<1e-6),'survivors regroup');
 function offsetAtRest(p,i){return p.y-army.y-home[i].y}
 if(modern){assert(run.count>=220&&peak>60&&run.impact<.81&&spread>8)}else if(!baseline){
  assert(compression>10&&tailDelay>.2&&spread>8,'front slows before rear, wings spread');
  assert((run.losses===undefined?run.count===240:run.count>=220&&run.count<=240)&&peak>110&&Math.abs(run.impact-.8125)<STEP,'preserve impact');
 }
 if(run.losses!==undefined)assert(run.losses>0&&army.soldiers.reduce((n,p)=>n+p.hits,0)===run.count);
 console.log({loss:run.losses,lane,slowMotion,first:run.impact,hits:run.count,peak,clock,compression,spread,tailDelay});
 return JSON.stringify([run.reds,...fallen.keys()]);
}
for(const lane of [440,600,760])assert.equal(attempt(lane,false),attempt(lane,true));
charge();for(let step=0;step<90;step++)tick();assert(run.count>0);charge();assert(!run.count&&!run.losses&&time===0);
$('reset').onclick();assert(run.phase==='ready'&&army.x===600);
$('mode').onclick();canvas.getBoundingClientRect=()=>({width:1200,height:800,left:0,top:0});assert(!drill&&army.type==='line');reshape('wedge');
for(let step=0;step<500;step++)tick();draw();
assert(army.soldiers.every((person,index)=>{const goal=target(army,army.slots[index]);return Math.hypot(person.x-goal.x,person.y-goal.y)<5}));
move({x:600,y:390});for(let step=0;step<160;step++)tick();assert(!army.goal&&Math.abs(army.y-390)<1);
$('mode').onclick();draw();assert(drill&&run.phase==='ready'&&!slow);
console.log('PASS charge, replay, reset, pause, mode switching, free formation and move');
`,{console,document,assert,baseline,window:{addEventListener:noop},requestAnimationFrame:noop});


