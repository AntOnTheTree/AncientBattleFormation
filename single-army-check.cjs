const fs=require('node:fs'),vm=require('node:vm');
const noop=()=>{},ctx=new Proxy({},{get:()=>noop}),element=()=>({getContext:()=>ctx,classList:{toggle:noop},setPointerCapture:noop});
const els={},doc={querySelector:element,querySelectorAll:()=>[],getElementById:k=>els[k]??=element()};
vm.runInNewContext(fs.readFileSync('ABF-v0.6.html','utf8').split('<script>')[1].split('</script>')[0]+`
function check(v,m){if(!v)throw Error(m)}
function step(n){for(let i=0;i<n;i++)tick()}
function error(){return army.soldiers.reduce((a,s,i)=>{let p=target(army,army.slots[i]);return a+Math.hypot(s.x-p.x,s.y-p.y)},0)/N}
for(let form of ['line','crescent','wedge']){
 reset();reshape(form);step(1600);
 check(army.soldiers.length===500,'one army 500 people');check(new Set(army.slots.map(p=>p.x+','+p.y)).size===500,'unique slots');
 console.log(form,'mean slot error',error());check(error()<2,'formation settles');
 check(army.soldiers.every(s=>Number.isFinite(s.x+s.y)&&s.x>=0&&s.x<=1200&&s.y>=0&&s.y<=800),'in field');
}
reset();move({x:800,y:350});step(2400);check(!army.goal,'arrives');check(Math.hypot(army.x-800,army.y-350)<2,'destination');
paused=true;let before=JSON.stringify(army);step(20);check(before===JSON.stringify(army),'pause');
paused=false;army.want+=Math.PI/2;step(1200);check(Math.abs(angle(army.want,army.face))<.01&&error()<2,'turn settles');
move({x:300,y:500});step(100);stop();let x=army.x,y=army.y;step(100);check(army.x===x&&army.y===y,'stop');
reset();draw();console.log('PASS one army, 500 slots, formations, move, pause, turn, stop, reset');
`,{console,document:doc,requestAnimationFrame:noop});
