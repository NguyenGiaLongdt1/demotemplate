// Phỏng theo hình học Đông Sơn. Vẽ một lần rồi xoay cả vành.
function makeDrum(){
 const tile=document.createElement('canvas');tile.width=tile.height=940;
 const c=tile.getContext('2d');c.translate(470,470);
 c.fillStyle=c.strokeStyle='#f7c46b';
 function circle(r,line){c.lineWidth=line;c.beginPath();c.arc(0,0,r,0,tau);c.stroke()}
 for(const r of [320,327,370,375,387,429,436,445])circle(r,r===375?4:1.5);
 for(let i=0;i<84;i++){
  c.rotate(tau/84);c.lineWidth=2;c.beginPath();
  c.moveTo(-12,332);c.lineTo(0,365);c.lineTo(12,332);c.closePath();c.stroke();
  c.beginPath();c.arc(0,341,3,0,tau);c.fill();
  c.beginPath();c.arc(0,408,9,0,tau);c.stroke();c.beginPath();c.arc(0,408,3,0,tau);c.fill();
  c.fillRect(-15,392,1.5,33);
 }
 for(let i=0;i<14;i++){
  c.rotate(tau/14);c.beginPath();c.moveTo(-33,315);c.lineTo(0,274);c.lineTo(33,315);c.closePath();c.stroke();
 }
 return tile;
}
let drum;
function drawDrum(t){
 if(!fx.drum)return;
 drum??=makeDrum();
 const size=Math.min(w*.96,h*.85);
 ctx.save();ctx.translate(w/2,h/2);ctx.rotate(t*.086);
 ctx.globalAlpha=.7;ctx.drawImage(drum,-size/2,-size/2,size,size);ctx.restore();
}
