const assert=require('node:assert/strict')
const stub={parentNode:{style:{}},getContext:()=>new Proxy({},{get:()=>()=>{}})}
const document={getElementById:()=>stub,createElement:()=>stub,querySelectorAll:()=>[]}
const window={scrollTo(){}},localStorage={setItem(){},getItem(){}},setInterval=()=>{}
const game=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
eval(game+`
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
 heal();battle('boss');for(let j=0;b&&j<500;j++)attack(2)
 assert(!b&&s.team.every(m=>m.hp===max(m)))
}
`)
