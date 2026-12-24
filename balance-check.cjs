const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},brush=new Proxy({},{get:(_,key)=>key==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const element=()=>({classList:{toggle:noop},getContext:()=>brush,setPointerCapture:noop,getBoundingClientRect:()=>({width:1200,height:800,left:0,top:0})});
const elements={},document={body:element(),querySelector:element,querySelectorAll:()=>[],createElement:element,getElementById:key=>elements[key]??=element()};
const page=fs.readFileSync(process.argv[2]||'index.html','utf8');
const baseline=page.includes('<small>v0.7</small>');
vm.runInNewContext(page.split('<script>')[1].split('</script>')[0]+`


for(const lane of [440,600,760])for(const mode of [false,true]){
 reset(lane);if(braced!==mode)$('brace').onclick();charge();
 assert(run.units.every(p=>p.inv===1&&p.balance===155));
 let last=[0,0];
 for(let i=0;i<350;i++){
 tick();
 if(i===80){$('play').onclick();const clock=time;tick();assert.equal(time,clock);$('play').onclick()}
 if(i%10===0||i===349){
 for(const [k,team] of [army.soldiers,run.reds].entries()){
 assert.equal(team.filter(p=>p.down).length,k?run.count:run.losses);
 assert.equal(team.filter(p=>p.dead).length,run.dead[k]);
 assert.equal(team.filter(p=>p.recovered).length,run.recovered[k]);
 assert(run.dead[k]>=last[k]);last[k]=run.dead[k];
 assert(team.every(p=>Number.isFinite(p.x+p.y+p.damage)&&(!p.dead||p.down)));
 }
 assert.equal(run.passed,army.soldiers.filter(p=>!p.down&&p.y<291).length);
 }
 }
 assert.equal(run.phase,'done');
 draw();console.log(lane,mode,run.losses,run.count,run.passed,run.dead,run.recovered);charge();assert(run.units.every(p=>!p.down&&!p.dead&&!p.damage&&!p.recovered))
}
`,{page,console,document,assert,baseline,window:{addEventListener:noop},requestAnimationFrame:noop});



