// Một vòng vẽ duy nhất cho pháo, sao, cánh hoa, hoa đăng và mặt hồ.
const sky=$('#sky'),ctx=sky.getContext('2d'),tau=2*Math.PI;
const rand=(a,b)=>a+Math.random()*(b-a);
let w,h,d,wide,raf=0,prev=0,clock=0,next=0,round=0,settled=false;
let sparks=[],shots=[],dots=[],ambient=[],petals=[];
let palette=['#ffd476','#ffeab3','#ffa5a5','#9aefff','#d4b7ff'];
function resize(){
 w=innerWidth;h=innerHeight;wide=w>h;d=Math.min(devicePixelRatio||1,2.5,Math.sqrt(3200000/(w*h)));
 sky.width=w*d;sky.height=h*d;ctx.setTransform(d,0,0,d,0,0);
 ambient=Array.from({length:wide?Math.round(fx.stars*1.5):fx.stars},()=>[Math.random(),Math.random(),rand(.35,1.55),rand(0,tau)]);
 petals=Array.from({length:fx.petals},()=>[Math.random(),Math.random(),rand(10,17),rand(3,6)]);
 sparks=[];shots=[];floating.length=0;
}
function nameDust(){
 const m=document.createElement('canvas');m.width=640;m.height=170;
 const c=m.getContext('2d');c.textAlign='center';c.textBaseline='middle';c.font='110px "Great Vibes"';
 const size=Math.min(110,110*575/c.measureText(nameTo).width);
 c.font=size+'px "Great Vibes"';c.fillStyle='white';c.fillText(nameTo,320,85);
 const pix=c.getImageData(0,0,640,170).data;
 for(let y=0;y<170;y+=3)for(let x=0;x<640;x+=3)if(pix[4*(y*640+x)+3]>90) dots.push([(x-320)/640,(y-85)/640,rand(-.7,.7),rand(-.8,.8),Math.random()]);
}
function scene(t){
 ctx.globalAlpha=1;ctx.fillStyle='#fff4c6';
 for(const [x,y,r,p] of ambient){
   ctx.globalAlpha=.48+.43*Math.sin(t*1.7+p);
   ctx.fillRect(x*w,y*h,r,r);
   if(r>1.37){ctx.fillRect(x*w-2,y*h,5,.75);ctx.fillRect(x*w,y*h-2,.75,5)}
 }
 ctx.globalAlpha=1;
 if(intro.hidden && ending.hidden){
    moonlight(t);flock(riverTime);blossoms(t);
 }else if(!intro.hidden)drawDrum(t);
}
function frame(now){
 raf=requestAnimationFrame(frame);
 if(now-prev<15)return;
 const dt=prev?Math.min(.06,(now-prev)/1000):0;prev=now;clock+=dt;
 if(intro.hidden && ending.hidden && riverScene){
   riverTime+=dt*fx.speed;
   riverScene(riverTime);
 }
 ctx.clearRect(0,0,w,h);scene(clock*fx.speed);
 if(!intro.hidden){
   let spread=Math.max(0,1-clock/1.48)**2+Math.max(0,clock-3.35)**2;
   const size=Math.min(w*1.05,h*.96);
   ctx.fillStyle='#ffdb87';
   for(const [x,y,dx,dy,f] of dots){
     ctx.globalAlpha=(.35+.65*f)*Math.min(1,spread*22);
     ctx.fillRect(w/2+size*(x+dx*spread),h*.52+size*(y+dy*spread),2,2);
   }
   ctx.globalAlpha=1;
 }else if(!settled){settled=true;next=clock+1;dots=[]}
 drawFireworks(dt);
}
function pauseSky(){cancelAnimationFrame(raf);raf=0;prev=0}
function resumeSky(){if(!document.hidden&&!gift.open&&!less&&!raf)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',()=>document.hidden?pauseSky():resumeSky());
window.addEventListener('resize',resize);
resize();resumeSky();
if(opening)document.fonts.load('80px "Great Vibes"',nameTo).then(nameDust);
