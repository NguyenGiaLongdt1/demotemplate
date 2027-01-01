const floating=[];
function dropLight(x,y){
 const box=riverBox;
 if(!box||!fx.water)return;
 floating.push({x:Math.max(.025,Math.min(.975,(x-box.left)/box.width)),y:Math.max(.12,Math.min(.91,(y-box.top)/box.height)),birth:riverTime});
 if(floating.length>6)floating.shift();
}
function lotus(g,x,y,size,t,open,alpha){
 const r=13*size;
 reflection(g,x,y,r,t,alpha);ripple(g,x,y,t,r*1.9,.24*alpha);
 g.save();g.translate(x,y);g.scale(size,size);g.rotate(.042*wave(t,x/900,.6));
 const halo=g.createRadialGradient(0,-5,1,0,-5,18);
 halo.addColorStop(0,'#ffda5c');halo.addColorStop(.44,'#ff8c1280');halo.addColorStop(1,'#ff8c1200');
 g.globalAlpha=alpha*fx.lotusGlow;g.fillStyle=halo;g.fillRect(-18,-23,36,36);g.globalAlpha=alpha*.91;
 for(let i=-2;i<=2;i++){
  g.save();g.rotate(i*(.18+open*.41));g.fillStyle=i%2?'#e79938':'#d96323';g.strokeStyle='#ffce82';g.lineWidth=.8;
  g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(-7,-5,0,-13);g.quadraticCurveTo(7,-5,0,0);g.fill();g.stroke();g.restore();
 }
 g.fillStyle='#ffe7aa';g.beginPath();g.ellipse(0,-7,1.5,3.3+.6*Math.sin(t*5),.09,0,tau);g.fill();g.restore();
}
function waterLights(g,t,width,height,land){
 for(let i=0;i<fx.lotusCount;i++){
   const p=(t*fx.lotusSpeed+i/Math.max(1,fx.lotusCount)+.25)%1;
   const u=(land?.21:.29)+p*(land?.8:.72);
   const z=.82+.073*(i%2);
   const a=Math.min(1,p*10,(1-p)*10)*.88;
   lotus(g,u*width,z*height+wave(t,u,z)*2.2,land?.94:1.1,t,1,a);
 }
 for(let i=floating.length-1;i>=0;i--){
   const f=floating[i],age=t-f.birth;if(age>17){floating.splice(i,1);continue}
   const u=f.x+age*fx.lotusSpeed*.69;
   const x=u*width,y=f.y*height+wave(t,u,f.y)*2.2;
   if(age<3){
     g.save();g.strokeStyle='#ffda87';g.lineWidth=1.4;
     for(let j=0;j<3;j++){
       const p=(age-j*.26)/2.4;if(p<=0||p>=1)continue;
       g.globalAlpha=.42*(1-p);g.beginPath();g.ellipse(x,y,110*p,19*p,0,0,tau);g.stroke();
     }
     g.restore();
   }
   lotus(g,x,y,(land?1.43:1.9)*Math.min(1,age*2.8),t,Math.min(1,age*1.15),Math.min(1,(17-age)/3));
 }
}
