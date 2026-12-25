const assert=require('node:assert/strict')
const stub={parentNode:{style:{}},getContext:()=>new Proxy({},{get:()=>()=>{}})}
const document={getElementById:()=>stub,createElement:()=>stub,querySelectorAll:()=>[]}
const window={scrollTo(){}},localStorage={setItem(){},getItem(){}},setInterval=()=>{}
const game=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
eval(game+`
render=()=>{}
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
