const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const noop=()=>{},brush=new Proxy({},{get:(_,key)=>key==='createRadialGradient'?()=>({addColorStop:noop}):noop});
const element=()=>({classList:{toggle:noop},getContext:()=>brush,setPointerCapture:noop,getBoundingClientRect:()=>({width:1200,height:800,left:0,top:0})});
const elements={},document={body:element(),querySelector:element,querySelectorAll:()=>[],createElement:element,getElementById:key=>elements[key]??=element()};
const page=fs.readFileSync(process.argv[2]||'index.html','utf8');
const baseline=page.includes('<small>v0.7</small>');
vm.runInNewContext(page.split('<script>')[1].split('</script>')[0]+`

const a={x:0,y:0,vx:10,vy:0,inv:1,blue:true},b={...a,x:8,vx:0,inv:.5};
collide(a,b);assert(Math.abs(a.vx+2*b.vx-10)<1e-8&&b.vx>0&&b.x-a.x>8);
for(const lane of [440,600,760])for(const mode of [false,true]){
 reset(lane);if(braced!==mode)$('brace').onclick();
 let result;
 for(const rate of [false,true]){
 slow=rate;charge();let clock=0;
 while(run.phase==='rush'&&clock<16000){
 frame(clock);clock+=50;
 if(clock===500)assert(!run.count&&!run.losses);
 if(clock===1500){$('play').onclick();const now=time;frame(clock);assert.equal(time,now);$('play').onclick()}
 }
 assert.equal(run.phase,'done');assert(run.units.every(p=>Number.isFinite(p.x+p.y+p.vx+p.vy)));
 assert.equal(run.count,run.reds.filter(p=>p.down&&p.z===0).length);
 assert.equal(run.losses,army.soldiers.filter(p=>p.down).length);
 if(!run.dead)assert.equal(run.passed>=250,!mode);else assert.equal(run.passed,army.soldiers.filter(p=>!p.down&&p.y<291).length);
 if(run.units.some(p=>p.slideTime!==undefined)){
  for(const p of run.units)if(p.down){
   assert(Math.hypot(p.x-p.fromX,p.y-p.fromY)<=43.501);
   assert(p.dx*p.vx+p.dy*p.vy>=0&&p.z===0);
  }
 }
 const score=[run.count,run.losses,run.passed].join('/');
 if(result)assert.equal(score,result);result=score;
 }
 console.log(lane,mode,result)
}
$('reset').onclick();assert(!run.losses&&!run.count);
if(page.includes('id="mode"')){$('mode').onclick();draw();assert(!drill&&army.soldiers.length===500);$('mode').onclick();draw();assert(drill&&canvas.width===1080);}else{draw();assert(!page.includes('自由排阵'));assert.equal($('brace').textContent,run.dead?'敌阵：密排':'敌方防守：加强')}
console.log('PASS');
`,{page,console,document,assert,baseline,window:{addEventListener:noop},requestAnimationFrame:noop});



