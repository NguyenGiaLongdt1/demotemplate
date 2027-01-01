// Ánh sao chạy trên vành trăng, đèn lụa đổi sáng nhẹ.
function moonlight(t){
 if(!fx.moon)return;
 const aspect=w/h;
 const bw=wide?w:aspect>=.62?h*.53:aspect>=.49&&aspect<.53?h*.52:w;
 const bh=wide?h:aspect>=.62?h*.99:aspect>=.53?h*.96:bw*2.11;
 const cx=w*(wide?.236:.5),cy=bh*(wide?.29:.147),rx=bw*(wide?.169:.315),ry=bh*(wide?.267:.133);
 ctx.save();ctx.globalCompositeOperation='lighter';
 for(let j=0;j<2;j++){
  const x=w/2+(j?1:-1)*bw*(wide?.455:.41),y=bh*(wide?.14:.086),size=bw*(wide?.033:.062);
  const light=ctx.createRadialGradient(x,y,1,x,y,size);
  light.addColorStop(0,'#ffde76');light.addColorStop(1,'#ff740000');
  ctx.globalAlpha=.32+.2*Math.sin(t*2.4+j);ctx.fillStyle=light;ctx.fillRect(x-size,y-size,2*size,2*size);
 }
 for(let j=0;j<2;j++){
  const a=t*.43+j*Math.PI;
  for(let k=0;k<23;k++){
   const angle=a-k*.012;
   const x=cx+rx*Math.cos(angle),y=cy+ry*Math.sin(angle);
   ctx.globalAlpha=(1-k/23)*.9;ctx.fillStyle='#ffdc81';ctx.fillRect(x-1,y-1,2,2);
   if(!k){ctx.fillStyle='#fff4b7';ctx.fillRect(x-6,y-.6,12,1.2);ctx.fillRect(x-.6,y-7,1.2,14)}
  }
 }
 ctx.restore();
}
