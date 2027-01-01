// Vẽ sẵn ánh sao vào một canvas nhỏ, dùng lại cho cả đàn.
const craneSpark=document.createElement('canvas');
craneSpark.width=craneSpark.height=96;
(()=>{
 const g=craneSpark.getContext('2d');g.translate(48,48);
 const halo=g.createRadialGradient(0,0,0,0,0,47);
 halo.addColorStop(0,'#fffbd9');halo.addColorStop(.16,'#ffd06bc4');
 halo.addColorStop(.46,'#ffa52342');halo.addColorStop(1,'#ff922000');
 g.fillStyle=halo;g.fillRect(-48,-48,96,96);
 g.fillStyle='#ffecaa';g.fill(new Path2D('M0 -36 Q2 -3 25 0 Q2 3 0 36 Q-2 3 -25 0 Q-2 -3 0 -36'));
 g.fillStyle='#fffef4';g.beginPath();g.arc(0,0,6,0,Math.PI*2);g.fill();
})();
const craneDust=[];
let lastDust=-1,dustWidth=0,dustHeight=0;
function fallingStarlight(t){
 const rate=Math.max(0,Math.min(14,fx.craneStars));
 const T=Math.max(23,fx.flightSeconds),phase=t%T*30/T;
 if(!rate||phase<4||phase>18||w!==dustWidth||h!==dustHeight||t<lastDust){
   craneDust.length=0;lastDust=t-.08;dustWidth=w;dustHeight=h;
   if(!rate||phase<4||phase>18)return;
 }
 const unit=Math.max(.78,Math.min(1.65,Math.min(w,h)/390));
 // Tách hạt khỏi tọa độ đuôi ngay khi sinh. Chỉ phát sáng ở lượt bay đi.
 for(let i=0;i<Math.min(6,fx.birdCount);i++){
   const shift=i*.382;
   const first=Math.floor(Math.max(lastDust,t-.18)*rate+shift)+1;
   for(let n=first;n<=t*rate+shift;n++){
     const born=(n-shift)/rate,b=cranePose(i,born);
     if(!b||b.air<.7||born%T*30/T>=16)continue;
     const x=b.x-24*b.s*Math.cos(b.tilt),y=b.y-b.s*(18+24*Math.sin(b.tilt));
     if(x>w+8||y<0||craneDust.length>=180)continue;
     const bright=Math.random()<.36;
     craneDust.push({x,y,born,life:rand(1.08,1.97),vx:rand(-7,6),vy:rand(7,18),
       seed:rand(0,6.28),freq:rand(7,12),r:bright?rand(4,6.3):rand(1.6,3.4)});
   }
 }
 lastDust=t;
 const g=ctx,wind=gust(t,.5);
 g.save();
 let count=0;
 for(const p of craneDust){
   const age=t-p.born,u=age/p.life;
   if(u>=1)continue;
   craneDust[count++]=p;
   const pulse=.5+.5*Math.cos(p.freq*age+p.seed);
   const x=p.x+unit*(age*p.vx+4*(Math.sin(age*2.6+p.seed)-Math.sin(p.seed))+age*3*wind);
   const y=p.y+unit*fx.starFall*(p.vy*age+12*age*age);
   const r=p.r*unit*(.67+.5*pulse)*(1-.25*u);
   g.globalAlpha=Math.min(1,age*11)*(1-u*u)*(.38+.62*pulse);
   g.drawImage(craneSpark,x-r,y-r,r*2,r*2);
 }
 craneDust.length=count;g.restore();
}
