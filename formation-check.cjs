const fs=require('node:fs'),vm=require('node:vm');
const noop=()=>{},ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop});
const elem=()=>({classList:{toggle:noop},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:1200,height:660}),setPointerCapture:noop});
const els={bar:{children:Array.from({length:10},elem)}};
const doc={createElement:elem,querySelector:elem,querySelectorAll:()=>[],getElementById:k=>els[k]??=elem()};
vm.runInNewContext(fs.readFileSync('ABF-v0.5.html','utf8').split('<script>')[1].split('</script>')[0]+`
function check(ok,msg){if(!ok)throw Error(msg)}
function step(n){for(let i=0;i<n;i++)tick()}
for(let shape of ['line','column','wedge']){
 let slots=shapeSlots(shape);check(slots.length===60,'60 slots');check(new Set(slots.map(p=>p.x+','+p.y)).size===60,'unique slots');
}
init(0);pick(3);let before=units.filter(u=>!u.red).map(u=>({x:u.x,y:u.y}));
command('go');phase=1;step(20);
let blue=units.filter(u=>!u.red);
check(new Set(blue.map(u=>u.plan)).size===1,'shared army plan');
let moves=blue.map((u,i)=>u.y-before[i].y);
check(Math.max(...moves)-Math.min(...moves)<1,'coordinated march preserves depth');
let snapshot=JSON.stringify(units);phase=2;tick();check(JSON.stringify(units)===snapshot,'pause');
pick(5);reshape('wedge');check(selected.every(u=>u.morph===1),'pending reshape');
phase=1;step(100);check(selected.every(u=>u.morph<.1),'reshape completes');
check(selected.every(u=>hull(u.local).length>3),'wedge footprint');
phase=2;pick(3);drag={a:{x:600,y:450},b:{x:600,y:450}};
let pts=targets();check(Math.abs((pts[0].x-pts[1].x)-(selected[0].x-selected[1].x))<.001,'click preserves offsets');drag=null;
command('move',pts);check(new Set(selected.map(u=>u.plan)).size===1,'group move plan');
command('hold');check(selected.every(u=>u.mode==='hold'),'replacement');
init(1);phase=0;draw();check(total(false)===480&&total(true)===480,'reset');
for(let f=0;f<3;f++){
 init(f);phase=1;
 for(let j=0;j<3650&&phase===1;j++){tick();check(units.every(u=>Number.isFinite(u.x+u.y+u.hp+u.m+u.face)&&u.soldiers.every(z=>Number.isFinite(z.x+z.y))),'finite state')}
 check(phase===3,'complete battle');draw();console.log('battle',f,end,Math.round(t),total(false),total(true));
}
console.log('PASS formation geometry, coordinated march, reshape, orders, pause, reset, battles');
`,{console,document:doc,requestAnimationFrame:noop});
