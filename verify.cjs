const assert=require('node:assert/strict')
const stub={parentNode:{style:{}},getContext:()=>new Proxy({},{get:()=>()=>{}})}
const document={getElementById:()=>stub,createElement:()=>stub,querySelectorAll:()=>[]}
const window={scrollTo(){}},localStorage={data:new Map(),setItem(k,v){this.data.set(k,v)},getItem(k){return this.data.get(k)}},setInterval=()=>{}
const game=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
eval(game+`
const realUI=render
let seed=1947
Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
start(0)
for(let z=0;z<5;z++){
 s.wins=5;travel(z)
 for(let [x,y] of sites){reach(x,y);assert(path.length);path=[]}
 openPuzzle();assert(!puzzle.every(Boolean))
 boards[z].forEach(turnLamp)
 assert.equal(s.charm,z)
 assert.equal(read(JSON.stringify(s)).charm,z)
 for(let p of ['team','dex','travel','intro','shop','relic','map'])go(p)
}
let old=JSON.parse(JSON.stringify(s))
delete old.depth;delete old.clues;delete old.cleared;delete old.loot;delete old.decisions;delete old.finale
delete old.sigils;delete old.charm;delete old.crown
s=read(JSON.stringify(old));prepare();assert.equal(s.charm,-1)
assert.throws(()=>read('{"team":[]}'))
for(let i=0;i<=20;i+=2){
 s.team=[mon(i,6)];battle('wild',8);attack(3)
 assert(b.used.has(current()));assert(b.power>=0);world('ok')
}
render=()=>{}
let wins=0,attempts=0,captures=0
for(let run=0;run<30;run++){
 start(2*(run%3))
 for(let z=0;z<5;z++){
 travel(z)
 for(let id of wild[z]){
 if(s.dex.includes(id))continue
 for(let a=0;a<60&&!s.dex.includes(id);a++){
 heal();battle('wild',id)
 while(b&&power(0)<enemy().hp)attack(0)
 while(b&&s.nets){attempts++;capture()}
 if(b)world('Retirada')
 }
 assert(s.dex.includes(id));captures++
 }
 for(let a=0;a<10&&s.wins<=z;a++){
 for(let mode of ['rival','boss']){
 heal();battle(mode)
 while(b)attack(b.power>=2?1:0)
 }}
 assert.equal(s.wins,z+1)
 }
 assert.equal(page,'end')
 for(let j=0;j<30&&!s.crown;j++){
 trial()
 while(b)attack(b.power>=2?1:0)
 if(!s.crown){heal();battle('boss');while(b)attack(b.power>=2?1:0)}
 }
 assert(s.crown);wins++
}
console.log({wins,attempts,captures})
function clearCombat(){
 for(let j=0;b&&j<300;j++)attack(b.power>=2?1:0)
 assert(!b)
}
const simulated=render
render=()=>{}
for(let mask=0;mask<32;mask++){
 start(0);s.wins=5
 s.team=[0,2,4,6,8,20].map(i=>mon(i,26))
 for(let z=0;z<5;z++){
 travel(z);enter(1)
 assert(!available(z,2))
 for(let [x,y] of sites){reach(x,y);assert(path.length);path=[]}
 inspectClue();if(z){inputClue((challenges[z][3][0]+1)%challenges[z][2].length);assert.equal(progress,0);challenges[z][3].forEach(inputClue)}assert(s.clues.includes(z));decide(1+((mask>>z)&1))
 enter(2);assert.equal(s.depth,2)
 for(let [x,y] of sites){reach(x,y);assert(path.length);path=[]}
 assert(!story().includes('undefined'))
 battle('guardian');clearCombat()
 s=read(JSON.stringify(s));prepare()
 assert(s.cleared.includes(z))
 }
 assert(ready());assert(!logbook().includes('undefined'))
 let saved=JSON.stringify(s)
 for(let n of [1,2]){
 s=read(saved);ending(n);assert.equal(s.finale,n);assert(locals().includes(21))
 assert(!epilogue().includes('undefined'))
 }
}
console.log('64 finales verificados')
for(let i=0;i<48;i++){
 assert(habitats(baseId(i)).length)
 assert(lore[family({i})]&&talents[family({i})]&&hints[family({i})])
 s.team=[mon(i,4)];battle('wild',20);attack(3)
 assert(!b||Number.isFinite(enemy().hp))
 world('ok')
}
render=simulated

for(let initial of [0,2,4]){
 start(initial)
 function fightToEnd(){
 for(let j=0;b&&j<200;j++)attack(b.power>=2?1:0)
 assert(!b)
 }
 for(let zone=0;zone<5;zone++){
 travel(zone)
 for(let [x,y] of sites){reach(x,y);assert(path.length,'site '+[zone,x,y]);path=[]}
 for(let i of wild[zone]){
 if(s.dex.includes(i))continue
 heal();battle('wild',i)
 let old=Math.random;Math.random=()=>0;capture();Math.random=old
 assert(s.dex.includes(i))
 }
 let tries=0
 do{
 heal();battle('rival');fightToEnd()
 heal();battle('boss');fightToEnd()
 assert(++tries<15)
 }while(s.wins<=zone)
 console.log(initial,zone,tries,s.team.map(m=>m.l).join(','))
 read(JSON.stringify(s))
 }
 assert.equal(page,'end')
 for(let j=0;j<50&&s.dex.length<21;j++){
 let k=s.team.findIndex(m=>m.i%2===0&&m.i!==20)
 assert(k>=0)
 swap(k);heal();battle('rival');fightToEnd()
 }
 assert.equal(s.dex.length,21)
 for(let z=0;z<5;z++){
 travel(z);enter(1);inspectClue();if(z){inputClue((challenges[z][3][0]+1)%challenges[z][2].length);assert.equal(progress,0);challenges[z][3].forEach(inputClue)}assert(s.clues.includes(z));decide(1+z%2);enter(2)
 for(let j=0;j<20&&!s.cleared.includes(z);j++){
 heal();battle('guardian');clearCombat()
 if(!s.cleared.includes(z)){heal();battle('boss');clearCombat()}
 }
 assert(s.cleared.includes(z))
 }
 ending(initial===0?1:2)
 for(let i=21;i<48;i++){
 if(adult(i))continue
 const place=habitats(i)[0];travel(place.z);enter(place.d);assert(locals().includes(i))
 for(let a=0;a<120&&!s.dex.includes(i);a++){
 heal();battle('wild',i)
 while(b&&power(0)<enemy().hp)attack(0)
 while(b&&s.nets)capture()
 if(b)world('fin')
 }
 assert(s.dex.includes(i))
 }
 assert.equal(s.team.length,25)
 for(let j=0;j<160&&s.dex.length<48;j++){
 let k=s.team.findIndex(m=>!adult(m.i)&&!solitary(m.i))
 assert(k>=0)
 swap(k);heal();battle('rival');clearCombat()
 }
 assert.equal(s.dex.length,48)
 assert.equal(read(JSON.stringify(s)).dex.length,48)
 console.log(initial,'48 registros, 25 familias')
 heal();battle('boss');for(let j=0;b&&j<500;j++)attack(2)
 assert(!b&&s.team.every(m=>m.hp===max(m)))
}
render=realUI
slot=0;start(0)
s.team=[0,2,4,6,8,10,12].map(i=>mon(i,6))
reorder(1);reorder(6)
assert.equal(s.team[1].i,12)
battle('wild',20);attack(3)
assert(b&&b.used.has(current()))
const after=JSON.stringify([current(),b.turn,b.power,b.queue,b.burn])
loadSlot(1);assert(!s);start(4)
loadSlot(2);assert(!s);start(2)
loadSlot(0);assert(checkpoint);resume()
assert(b.used.has(current()))
assert.equal(JSON.stringify([current(),b.turn,b.power,b.queue,b.burn]),after)
world('ok')
loadSlot(1);assert.equal(current().i,4)
loadSlot(2);assert.equal(current().i,2)
start(0);s.wins=5;s.crown=true;s.finale=2;s.dex=species.map((_,i)=>i)
s.sigils=s.rivals=[0,1,2,3,4];s.loot=coastNames.map((_,i)=>i)
s.team=[1,3,5,7,9,13].map(i=>mon(i,30))
for(let i=0;i<10;i++){
 let before=s.coins;claim(i);claim(i);assert.equal(before+50,s.coins)
}
for(let p of ['options','guide','honors','letter','rival','arrange','jobs'])go(p)
zoom=true;go('map');moveTo(...route(...sites[1])[0]);paint(.07)
s.charm=2
for(let i=0;i<5;i++){
 rematch(i);assert.equal(b.queue.length,6)
 attack(0);loadSlot(2);resume()
 assert.equal(b.mode,'master')
 clearCombat();assert(s.stars.includes(i))
}
assert(honors().includes('Leyenda de Cala Lumbre'))
console.log('Guardado por turno, 3 partidas, 10 encargos, 5 revanchas y formación OK')
render=realUI
start(0)
let legacy={...s,x:3,y:6}
delete legacy.layout;delete legacy.marks
s=read(JSON.stringify(legacy));prepare()
assert.deepEqual([s.x,s.y],[10,19])
assert.deepEqual(s.marks,[])
assert.throws(()=>read(JSON.stringify({...legacy,x:19})))
s.wins=5;s.decisions.fill(1)
let landCount=0,visits=0
sea.getBoundingClientRect=()=>({width:760,height:480,left:0,top:0})
for(let z=0;z<5;z++){
 travel(z)
 for(let d=0;d<3;d++){
 enter(d)
 assert.equal(s.depth,d)
 assert.equal(tiles.length,36);assert(tiles.every(r=>r.length===57))
 assert.equal(new Set(sites.map(p=>p.join())).size,15)
 assert(sites[9][1]<18&&sites[10][1]>18)
 let seenTiles=new Set(),pending=[[s.x,s.y]]
 for(let [x,y] of pending){
 if(!ground(x,y)||seenTiles.has(y*W+x))continue
 seenTiles.add(y*W+x);pending.push([x+1,y],[x-1,y],[x,y+1],[x,y-1])
 }
 assert.equal(seenTiles.size,tiles.flat().filter(Boolean).length)
 assert(seenTiles.size>1100)
 landCount+=seenTiles.size
 for(let [i,[a,k]] of sites.entries()){
 go('plan');assert(chart);assert(plan().includes('Mirador'))
 sea.onclick({clientX:(a+.5)*760/W,clientY:(k+.5)*480/H})
 assert.equal(page,'map')
 assert.deepEqual(path.at(-1),[a,k])
 let x=s.x,y=s.y
 for(let [u,v] of path){assert.equal(Math.abs(u-x)+Math.abs(v-y),1);assert(ground(u,v));x=u;y=v}
 visits++
 }
 window.onkeydown({key:'Escape'});assert(!path.length)
 for(let i of [9,10,11]){
 ;[s.x,s.y]=sites[i];lastTile=null
 let money=s.coins
 interact();assert(found(i));interact()
 assert.equal(s.coins,money+(i===11?80:0))
 for(zoom of [true,false]){
 paint(1);let scale=zoom?1.65:1
 assert(viewX>=0&&viewY>=0&&viewX+380/scale<=W*20+.001&&viewY+240/scale<=H*20+.001)
 let p=dir.find(([x,y])=>ground(s.x+x,s.y+y))
 let dest=[s.x+p[0],s.y+p[1]]
 sea.onclick({clientX:((dest[0]+.5)*20-viewX)*2*scale,clientY:((dest[1]+.5)*20-viewY)*2*scale})
 assert.deepEqual(path.at(-1),dest);path=[]
 }
 }
 go('plan');current().hp=1;warp(9)
 assert.equal(page,'map');assert.equal(current().hp,max(current()))
 loadSlot(slot);resume();assert.deepEqual([s.x,s.y],sites[9]);assert(found(10)&&found(11))
 for(let i of [12,13]){
 ;[s.x,s.y]=sites[i];interact();assert.equal(b.mode,'wild')
 if(i===13)assert(enemy().l>=6+3*z+d)
 world('OK')
 }
 ;[s.x,s.y]=sites[14];interact();assert.equal(s.depth,d===1?2:1)
 }
}
assert.equal(s.marks.length,90);assert.equal(visits,225)
console.log('15 mapas ·',landCount,'casillas conectadas ·',visits,'destinos · cámaras, migración, campamentos y muelles OK')
assert.equal(motions.length,species.length)
assert.equal(anchors.length,species.length)
assert.equal(new Set(motions.map(m=>m[4])).size,48)
assert.equal(motifs.length,25)
let transforms=0
const context=new Proxy({},{get:(g,key)=>(...values)=>{
 for(let v of values)if(typeof v==='number')assert(Number.isFinite(v),String(key))
 if(key==='rotate')transforms++
}})
sheets.push(...[0,1,2].map(()=>({naturalWidth:416})))
s.dex=species.map((_,i)=>i)
const priorSave=JSON.stringify(s)
reduced=false
const samples=new Set()
for(let i=0;i<48;i++){
 detail=i;go('entry')
 samples.add(JSON.stringify([.12,.46,.79].map(t=>pose(i,t))))
 for(let action of ['guard','strike','special','hurt','talent']){
 demonstration(action)
 for(let u of [.08,.31,.59,.81,1]){
 articulated(context,i,120,95,112,i%2===0,tick+u,action,u)
 if(action!=='hurt')effect(context,i,action,u,100,140,270,80)
 studio(tick+u)
 }
 }
}
assert.equal(samples.size,48)
assert.equal(JSON.stringify(s),priorSave)
assert(transforms>0)
reduced=true
const countBefore=transforms
articulated(context,6,0,0,96,false,1,'talent',.4)
effect(context,6,'talent',.4,12,30,90,80)
assert.equal(transforms,countBefore)
console.log('48 animaciones, 25 talentos, 240 demostraciones, movimiento reducido y partida sin cambios OK')
// Input and rendering should agree on arrival regardless of display refresh.
reduced=false
Math.random=()=>.99
const keyDown=(key,repeat=false)=>window.onkeydown({key,repeat,preventDefault(){}})
const keyUp=key=>window.onkeyup({key})
function walkFixture(){
 start(0);runMode=false;zoom=false
 // A flat clearing for exact motion tests, independent of terrain generation.
 for(let y=14;y<=24;y++)for(let x=7;x<=26;x++)tiles[y][x]=2
}
for(let fps of [30,60,90,120,144]){
 walkFixture();keyDown('ArrowRight')
 let oldX=camera()[0]
 for(let i=0;i<fps;i++){
 if(i%4===0)keyDown('ArrowRight',true)
 advanceWalk(1/fps)
 const px=camera()[0]
 assert(Math.abs(px-oldX-20/.194/fps)<1e-6)
 oldX=px
 }
 assert.equal(s.x,15)
 keyUp('ArrowRight');advanceWalk(.2)
 assert(!motion);assert.equal(s.x,16)
}
walkFixture()
keyDown('D');keyUp('D')
advanceWalk(.097)
assert.equal(s.x,10);assert.equal(camera()[0],220)
keyDown('w');keyUp('w')
advanceWalk(.098);assert.equal(s.x,11);assert.equal(face,1)
advanceWalk(.2);assert.equal(s.y,18);assert(!motion)
keyDown('Shift');keyDown('s');assert.equal(motion.duration,.116)
stopInput();advanceWalk(.3);assert(!motion);assert.equal(s.y,19)
tiles[19][12]=0;keyDown('d');advanceWalk(.3)
assert(!motion);assert.equal(s.x,11);assert.equal(face,2);keyUp('d')
walkFixture();const rect7={left:30,top:10,width:150,height:150}
for(const [x,y,d] of [[105,15,1],[35,85,3],[175,85,2],[105,155,0],[105,85,null]])assert.equal(pointDirection(x,y,rect7),d)
stub.getBoundingClientRect=()=>rect7
padPointer=8
steer({pointerId:8,clientX:175,clientY:85});advanceWalk(.09)
steer({pointerId:8,clientX:105,clientY:15});advanceWalk(.14)
assert.equal(face,1);assert(motion)
steer({pointerId:8,clientX:105,clientY:85});advanceWalk(.25)
assert(!motion);assert.deepEqual([s.x,s.y],[11,18])
walkFixture();reach(20,19);advanceWalk(.07);reach(12,17)
for(let i=0;i<60;i++)advanceWalk(1/60)
assert.deepEqual([s.x,s.y],[12,17]);assert(!motion)
reach(24,17);advanceWalk(.05);keyDown('Escape');advanceWalk(.24)
assert.equal(s.x,13);assert(!motion)
keyDown('s');go('plan');assert(!motion);assert(!heldKeys.size)
go('map');advanceWalk(.1);assert.equal(s.y,17)
walkFixture();sites[9]=[12,19];keyDown('d');keyUp('d');advanceWalk(.2)
assert.equal(targetSite(),9);assert(!found(9));keyDown('z');assert(found(9))
walkFixture();sites[9]=[11,19];reach(11,19);advanceWalk(.1)
assert(!found(9));advanceWalk(.04);assert(found(9));assert(!motion)
start(0);s.wins=5;s.decisions.fill(1)
for(let z=0;z<5;z++){
 travel(z)
 for(let d=0;d<3;d++){
 enter(d);const [x,y]=sites[11];reach(x,y)
 for(let n=0;n<300&&(motion||path.length);n++)advanceWalk(.05)
 assert.deepEqual([s.x,s.y],[x,y]);assert(found(11));assert.equal(page,'map')
 }
}
console.log('Movimiento 30–144 Hz, giro en cola, carrera, cruceta, colisiones, cancelación y llegada en 15 mapas OK')
`)
