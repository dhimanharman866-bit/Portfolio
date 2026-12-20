const hero = [
  '     ########   ',
  '   ##hhhhhbbb#  ',
  '  #hbbbhbbbbbb# ',
  '  #bbbbbbbbbbb# ',
  '  #bbbsppppp#   ',
  '  #bbp########  ',
  '  #bpp#wk##wk#  ',
  '   #sp####p###  ',
  '    #spppppp#   ',
  '  ###oooooo#    ',
  ' #rr#fwwfff#    ',
  ' #rr#fooo#fp#   ',
  ' #rr#foooppp#   ',
  '  ###rrrrrr#    ',
  '    #dddddd#    ',
]
const colors = {'#':'#201a30',h:'#655064',b:'#352537',p:'#ffcc8b',s:'#d58564',w:'#fff',k:'#17243b',o:'#ff9024',r:'#b63a18',f:'#ff5917',d:'#344060'}
const sky = '#79ccff'
const ink = '#19243e'

export function drawQuest(ctx,g,platforms,items){
  function box(x,y,w,h,c){
    ctx.fillStyle=c
    ctx.fillRect(Math.round(x),Math.round(y),w,h)
  }
  function label(text,x,y,color='#fff'){
    ctx.fillStyle=color
    ctx.font='bold 11px monospace'
    ctx.fillText(text,x,y)
  }
  function disk(x,y,r,c){
    for(let j=-r;j<=r;j++){
      const half=Math.round(Math.sqrt(r*r-j*j))
      box(x-half,y+j,half*2+1,1,c)
    }
  }
  const cam=Math.max(0,Math.min(796,Math.round(g.x)-110))
  box(0,0,384,220,sky)
  for(let i=0;i<10;i++) box(0,60+i*13,384,14,'rgba(255,255,255,'+(i*.055)+')')
  for(let i=0;i<7;i++){
    const x=(i*135+g.time*5-cam*.15+810)%810-90
    const y=37+i%3*15
    box(x,y,72,6,'#ddf2ff')
    box(x+5,y-5,58,8,'white')
    box(x+16,y-12,24,8,'white')
    box(x+21,y-16,13,6,'white')
    box(x+44,y-9,12,5,'white')
  }
  for(let layer=0;layer<2;layer++){
    for(let i=0;i<384;i+=3){
      const t=i+cam*(.16+layer*.2)
      const y=Math.round((119+layer*29+Math.sin(t*.048)*14+Math.cos(t*.021)*12+Math.sin(t*.19)*2)/3)*3
      box(i,y,3,220-y,layer?'#428bb2':'#76b2d7')
      if(!layer && y<101) box(i,y,3,102-y,'#e4f6ff')
    }
  }
  for(let i=0;i<35;i++){
    const x=i*22-cam*.46
    const y=155+Math.sin(i*37)*11
    for(let j=0;j<10;j++) box(x-j*2,y+j*4,4*j+4,6,'#266f80')
  }
  function tree(x,y){
    box(x-8,y-62,16,63,'#48293e')
    box(x-4,y-62,7,60,'#995339')
    box(x-4,y-23,3,17,'#e08642')
    for(const [dx,dy,r] of [[-19,-55,21],[19,-58,19],[0,-74,26]]){
      for(const [off,c] of [[0,'#123f48'],[-5,'#12604c'],[-10,'#24994b'],[-15,'#74c72f'],[-20,'#b4e54a']]){
        const size=r+off*.7
        for(let i=-Math.floor(size/4);i<=size/4;i++){
          const w=4*Math.round(Math.sqrt(size*size-i*i*16)/4)
          box(x+dx-w,y+dy+off+i*4,w*2,4,c)
        }
      }
    }
  }
  for(const [l,r,y] of platforms){
    if(r<cam || l>cam+384) continue
    if(l===0 || l===428 || l===846) tree(l-cam+9,y)
    if(l===246 || l===640) tree(r-cam-6,y)
    const x=l-cam
    box(x,y,r-l,220-y,'#472c47')
    for(let i=0;i<r-l-7;i+=8){
      for(let j=10;j<220-y;j+=8){
        box(x+i,y+j,7,7,(i+j)%3?'#884336':'#663343')
        box(x+i,y+j,5,2,'#af5c36')
      }
      box(x+i,y+6,8,4+i%7,'#176542')
      box(x+i,y,8,6+i%5,'#59b329')
      box(x+i,y,8,3,'#cbf64f')
      if(i%40===0) box(x+i,y-4,2,4,'#86c329')
    }
  }
  for(const [i,item] of items.entries()){
    const x=item.x-cam,y=item.y
    if(x< -20 || x>404) continue
    if(item.flag){
      box(x,y-70,4,70,ink)
      box(x+4,y-68,32,20,'white')
      for(let j=0;j<4;j++)for(let k=0;k<5;k++)if((j+k)%2)box(x+4+j*8,y-68+k*4,8,4,ink)
    }else if(item.chest){
      box(x-15,y-19,30,19,ink)
      box(x-13,y-17,26,15,'#ae451e')
      for(const dx of [-12,8]) box(x+dx,y-17,4,15,'#ffcb35')
      box(x-15,y-12,30,3,'#ffcd42')
      box(x-4,y-13,8,8,ink)
      box(x-2,y-11,4,4,'#ffe073')
      if(g.got.has(i)) box(x-15,y-20,30,10,ink)
      else label('▼',x-3,y-26+Math.sin(g.time*4)*2,'#fff')
    }else if(!g.got.has(i)){
      const cy=Math.round(y+Math.sin(g.time*3+i)*3)
      disk(x,cy,16,'#fff6b5')
      disk(x,cy,14,'#ffae19')
      disk(x,cy,12,ink)
      label(item.icon,x-item.icon.length*3.3,cy+4,item.color)
      box(x+12,cy-16,7,1,'white')
      box(x+15,cy-19,1,7,'white')
    }
  }
  for(const p of g.sparks) box(p.x-cam,p.y,3,3,p.color)
  ctx.save()
  ctx.translate(Math.round(g.x)-cam,Math.round(g.y))
  ctx.scale(g.face,1)
  const step=g.grounded ? (g.walk ? Math.round(Math.sin(g.time*22)*4):0) : 5
  hero.forEach((row,j)=>[...row].forEach((v,i)=>{
    if(colors[v]) box(i*2-16,j*2-36,2,2,colors[v])
  }))
  for(const side of [-1,1]){
    const x=(4+step)*side
    box(x-3,-6,6,6,ink)
    box(x-3,-3,8,2,'#fff')
  }
  ctx.restore()
  box(8,8,58,20,ink)
  for(let i=0;i<3;i++){
    const x=14+i*16,c=i<g.lives?'#ff5245':'#566178'
    box(x,13,5,3,c); box(x+7,13,5,3,c)
    for(let j=0;j<3;j++) box(x+j*2,16+j*2,12-j*4,2,c)
  }
  box(280,8,96,20,ink)
  label('★ '+g.score+'  '+g.skills+'/5',289,22,'#ffdb57')
  if(g.message) {
    box(86,34,212,20,ink)
    label(g.message,192-g.message.length*3.3,48)
  }
}
