const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{};
const ctx=new Proxy({createRadialGradient:()=>({addColorStop:noop})},{get:(o,k)=>o[k]||noop});
const element=()=>({classList:{toggle:noop},getContext:()=>ctx,getBoundingClientRect:()=>({left:0,top:0,width:1200,height:660}),setPointerCapture:noop});
const els={bar:{children:Array.from({length:10},element)}};
const sandbox={console,document:{createElement:element,querySelector:element,getElementById:k=>els[k]??=element()},requestAnimationFrame:noop};
const code=fs.readFileSync(process.argv[2]||'ABF-v0.4.html','utf8').split('<script>')[1].split('</script>')[0];
vm.runInNewContext(code+ `
function check(value,msg){if(!value)throw Error(msg)}
function run(f,deploy){
 init(f);phase=1;
 if(deploy){pick(7);command('go')}
 let j=0;
 for(;j<3700&&phase===1;j++){
 tick();check(units.every(u=>Number.isFinite(u.x+u.y+u.hp+u.m+u.face)),'finite state');
 check(units.every(u=>u.hp>=0&&u.hp<=60&&u.m<=100),'bounds');
 }
 check(phase===3,'battle concludes');draw();
 console.log('formation',f,'reserve',deploy,'result',end,'seconds',Math.round(t),'remaining',total(false),total(true));
}
for(let f=0;f<3;f++)for(let deploy of [false,true])run(f,deploy);
init(0);phase=2;let snapshot=JSON.stringify(units);tick();check(JSON.stringify(units)===snapshot,'paused simulation');
pick(7);command('move',[{x:420,y:350},{x:720,y:350}]);check(selected.every(u=>u.aim),'order accepted while paused');
command('hold');check(selected.every(u=>!u.aim&&u.mode==='hold'),'order replaced');
init(1);check(total(false)===480&&total(true)===480&&phase===0&&events.length===0,'reset');
// Isolate real combat rules to compare fixed facing under the same geometry.
function impact(braced,side=false){
 init(0);units=[units[0],units[8]];called=true;
 let defender=units[0],attacker=units[1];
 Object.assign(defender,{x:600,y:300,face:side?0:Math.PI/2,mode:braced?'hold':'go',brace:braced?1:0});
 Object.assign(attacker,{x:600,y:side?375:355,face:-Math.PI/2,mode:'go',vy:-43});
 phase=1;tick();
 return {morale:defender.m,y:defender.y,disorder:defender.disorder,attackerY:attacker.y};
}
let braced=impact(true),loose=impact(false),side=impact(true,true);
check(braced.morale>loose.morale,'bracing reduces impact morale loss');
check(braced.y>loose.y,'braced defender pushed less');
check(side.disorder>braced.disorder,'flank breaks cohesion more');
check(loose.y<300&&loose.attackerY>loose.y+50,'impact displaces without passing through');
console.log('PASS pause, commands, reset, braced/loose/flank collision',braced,loose,side);
`,sandbox);
