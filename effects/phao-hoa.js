function burst(x,y,color=palette[round++%palette.length],shape=round%3){
 if(less||!fx.fireworks)return;
 const r=Math.min(195,Math.min(w,h)*.32),n=wide?86:66;
 for(let i=0;i<n;i++){
  const a=i/n*tau+rand(-.025,.025),speed=r*(i%5===0?.65:shape===3?.93+.39*Math.cos(a*5-Math.PI/2):shape===1?rand(1.1,1.2):rand(.78,1.68));
  sparks.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,t:0,life:rand(1.05,1.85),col:i%5?color:'#fff3ba',g:shape===2?85:44});
 }
 if(sparks.length>330)sparks.splice(0,sparks.length-330);
}
function launch(x,y,delay=0){
 if(!fx.fireworks)return;
 shots.push({x:w*x,y:h*y,t:-delay,src:w*(x+.08),color:palette[round++%palette.length]});
}
function celebrate(){
 launch(.15,.31);launch(.84,.27,.12);launch(.48,.18,.38);launch(.66,.62,.75);
}
function drawFireworks(dt){
 if(!fx.fireworks)return;
 if(clock>next&&!gift.open&&ending.hidden){
   if(!intro.hidden){launch(.17,.3);launch(.83,.27,.12);launch(.52,.18,.4);next=clock+2.35}
   else{launch(wide?.52:.13,rand(.17,.34));launch(wide?.89:.88,rand(.18,.36),.06);next=clock+fx.interval+rand(-.22,.22)}
 }
 ctx.lineCap='round';ctx.globalCompositeOperation='lighter';
 for(let i=shots.length-1;i>=0;i--){
   const s=shots[i];s.t+=dt;if(s.t<0)continue;
   if(s.t>.91){burst(s.x,s.y,s.color,round%4);shots.splice(i,1);continue}
   for(let j=0;j<10;j++){
    const p=Math.max(0,1-(s.t-j*.008)/.91)**1.7;
    ctx.globalAlpha=1-j*.1;ctx.fillStyle=s.color;ctx.fillRect(s.x+(s.src-s.x)*p,s.y+(h-s.y)*p,2.1,4);
   }
 }
 const drag=Math.exp(-1.18*dt);
 for(let i=sparks.length-1;i>=0;i--){
   const p=sparks[i];p.t+=dt;const q=p.t/p.life;
   if(q>=1){sparks[i]=sparks[sparks.length-1];sparks.pop();continue}
   p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=drag;p.vy=p.vy*drag+p.g*dt;
   ctx.globalAlpha=(1-q)*.83;ctx.strokeStyle=p.col;ctx.lineWidth=1.25-q*.6;
   const len=Math.min(.12,p.t)*(.7+.3*Math.sin(i));
   ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*len,p.y-p.vy*len);ctx.stroke();
   ctx.fillStyle='#fff8ce';ctx.fillRect(p.x-.85,p.y-.85,1.7,1.7);
   if(i%2===0){ctx.fillStyle=p.col;ctx.globalAlpha*=.72;ctx.fillRect(p.x-p.vx*len*1.5,p.y-p.vy*len*1.5,1.15,1.15)}
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
}
