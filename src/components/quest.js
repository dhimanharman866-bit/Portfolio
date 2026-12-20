export const platforms = [[0,206,181],[246,388,157],[428,596,181],[640,802,153],[846,1180,180]]
export const items = [
  {x:116,y:140,icon:'Py',color:'#ffdc58',name:'Python'},
  {x:180,y:122,icon:'⚛',color:'#60dbff',name:'React'},
  {x:310,y:157,chest:true,name:'CareerPilot AI',detail:'Explore job matching and adaptive interviews with text, audio and video.',link:'#projects'},
  {x:492,y:139,icon:'API',color:'#69ffd6',name:'FastAPI'},
  {x:558,y:125,icon:'SQL',color:'#82caff',name:'PostgreSQL'},
  {x:721,y:153,chest:true,name:'CodeMind',detail:'Ask questions about a repository using a FAISS index and retrieval-augmented generation.',link:'#codemind'},
  {x:918,y:140,icon:'AI',color:'#ffa6ec',name:'AI'},
  {x:990,y:180,chest:true,name:'AutoML Pipeline',detail:'Train a model from a CSV and serve predictions through FastAPI.',link:'#automl'},
  {x:1116,y:180,flag:true,name:'Level complete'}
]

export function newGame(){
  return {x:68,y:181,vy:0,face:1,grounded:true,walk:false,time:0,lives:3,score:0,skills:0,
    got:new Set(),sparks:[],checkpoint:0,message:'',until:0,grace:0}
}

export function tick(g,keys,dt){
  g.time+=dt
  if(g.time>g.until) g.message=''
  const dir=Number(keys.has('right'))-Number(keys.has('left'))
  g.walk=!!dir
  if(dir) g.face=dir
  if(g.grounded) g.grace=.085
  if(keys.delete('jump') && g.grace>0){
    g.vy=-349
    g.grace=0
    g.sound=310
  }
  g.grace-=dt
  const previous=g.y
  g.x=Math.max(14,Math.min(1160,g.x+dir*154*dt))
  g.vy+=900*dt
  g.y+=g.vy*dt
  g.grounded=false
  platforms.forEach(([left,right,top],index)=>{
    if(g.x>=left-5 && g.x<=right+5 && previous<=top && g.y>=top){
      g.grounded=true
      g.y=top
      g.vy=0
      g.checkpoint=index
    }
  })
  if(g.y>250){
    g.lives--
    g.sound=115
    const [left,,top]=platforms[g.checkpoint]
    g.x=left+28
    g.y=top
    g.vy=0
    if(!g.lives) return {name:'Out of hearts',over:true}
  }
  for(const p of g.sparks){p.x+=p.dx*dt;p.y+=p.dy*dt;p.dy+=400*dt;p.life-=dt}
  g.sparks=g.sparks.filter(p=>p.life>0)
  for(const [i,item] of items.entries()){
    if(g.got.has(i) || Math.abs(item.x-g.x)>20) continue
    if(item.flag && g.grounded) return item
    if(item.chest && g.grounded){
      g.got.add(i)
      g.score+=100
      g.sound=784
      return item
    }
    if(!item.icon || Math.abs(item.y-(g.y-20))>30) continue
    g.got.add(i)
    g.skills++
    g.score+=50
    g.sound=550+g.skills*55
    g.message=item.name+' +50'
    if(g.skills===3) g.message='Fast track · Top 16% hackathon'
    if(g.skills===5) g.message='All skills · Oracle Agentic AI'
    g.until=g.time+1.6
    for(let j=0;j<18;j++) g.sparks.push({x:item.x,y:item.y,dx:105*Math.cos(j),dy:105*Math.sin(j)-55,color:j%2?'#ffad19':'white',life:.5})
  }
}

