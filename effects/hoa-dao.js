function blossoms(t){
 for(const [u,v,s,r] of petals){
   const f=(t/s+v)%1,x=(u+1.95-f*.64+.035*Math.sin(f*8+u*7))%1.2-.1;
   ctx.fillStyle=r>4.5?'#ff9d9c':'#fcdde0';ctx.globalAlpha=.72*Math.min(1,f*8,(1-f)*7);
   ctx.beginPath();ctx.ellipse(x*w,f*h,r,1.1+Math.abs(Math.cos(t+u*5))*1.45,Math.sin(t+u*4)+.6,0,tau);ctx.fill();
 }
 ctx.globalAlpha=1;
}
