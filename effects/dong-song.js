// Bến Trăng • Tất cả chuyển động trên sông dùng cùng pha, lệch theo vị trí.
let riverScene=null,riverTime=0,riverBox=null;
function wave(t,u,z){
 const phase=t*2*Math.PI/Math.max(2,fx.wavePeriod)-u*5.9+z*2.8;
 return fx.waveHeight*(1+.12*gust(t,u))*(Math.sin(phase)+.26*Math.sin(phase*1.76+u*3));
}
function prepareRiver({img,land,part},vessel){
 const width=img.naturalWidth,top=land?830:1530,height=img.naturalHeight-top;
 const surface=part('river-surface',[0,top,width,height]);
 vessel.boat.before(surface.el);
 const c=surface.ctx;c.setTransform(1,0,0,1,0,0);
 const tile=(w,h)=>{const el=document.createElement('canvas');el.width=w;el.height=h;return el};
 const still=tile(width,height),g=still.getContext('2d');
 g.drawImage(img,0,-top);g.drawImage(vessel.base,vessel.x,vessel.y-top);
 const locations=land?[[234,41,15],[395,25,11],[457,70,24],[807,55,18],[893,17,10],[1021,63,22],[1416,36,16],[1535,63,21],[1589,26,12]]:
 [[135,41,10],[493,189,22],[759,128,20],[814,68,14]];
 // Tách đèn vẽ sẵn khỏi vệt phản chiếu.
 const lamps=locations.map(([x,y,r])=>{
   const size=r*4,light=tile(size,size),p=light.getContext('2d');
   p.drawImage(img,x-size/2,y+top-size/2,size,size,0,0,size,size);
   p.globalCompositeOperation='destination-in';
   const m=p.createRadialGradient(size/2,size/2-r*.45,r*.94,size/2,size/2-r*.45,r*1.57);
   m.addColorStop(0,'black');m.addColorStop(1,'transparent');p.fillStyle=m;p.fillRect(0,0,size,size);
   // Lấp vùng đèn và vệt sáng cũ từ một vùng nước lân cận.
   const sx=land?938:432,span=Math.ceil(3.8*r);
   const left=Math.floor(x-span/2),sy=Math.max(0,Math.floor(y-1.58*r));
   const patch=tile(span,Math.min(height-sy,Math.ceil(5.1*r)));
   const pc=patch.getContext('2d');
   for(let j=0;j<patch.height;j+=3){
     const src=land?Math.min(98,sy+j):Math.min(86,sy+j);
     pc.drawImage(img,sx+Math.sin(j*.3)*6,top+src,land?47:41,3,0,j,span,3);
   }
   pc.globalCompositeOperation='destination-in';
   const grad=pc.createLinearGradient(0,0,span,0);
   grad.addColorStop(0,'transparent');grad.addColorStop(.23,'black');
   grad.addColorStop(.77,'black');grad.addColorStop(1,'transparent');
   pc.fillStyle=grad;pc.fillRect(0,0,span,patch.height);
   const fade=pc.createLinearGradient(0,0,0,patch.height);
   fade.addColorStop(0,'transparent');fade.addColorStop(.105,'black');
   fade.addColorStop(.64,'black');fade.addColorStop(1,'transparent');
   pc.fillStyle=fade;pc.fillRect(0,0,span,patch.height);
   g.drawImage(patch,left,sy);
   return {x,y,r,light};
 });
 // Bóng đèn đi theo thuyền.
 const lx=land?745:407,ly=land?43:165,lw=land?17:24;
 const glow=tile(lw*2,height-ly),gc=glow.getContext('2d');
 gc.drawImage(still,-lx+lw,-ly);
 const mask=gc.createLinearGradient(0,0,2*lw,0);
 mask.addColorStop(0,'transparent');mask.addColorStop(.32,'black');mask.addColorStop(.65,'black');mask.addColorStop(1,'transparent');
 gc.globalCompositeOperation='destination-in';gc.fillStyle=mask;gc.fillRect(0,0,2*lw,height-ly);
 g.drawImage(still,lx+lw+1,ly,lw,height-ly,lx-lw,ly,lw*2,height-ly);
 const bank=new Path2D(land?
 'M0 40L230 17L350 8L480 7L532 0H1130L1672 15V111H316L248 88L159 65L0 64Z':
 'M0 25L186 9L473 7L670 6L863 18V293H203L189 247L107 216L85 167L0 125Z');
 c.clip(bank);
 // Giữ cành hoa và lá ven bờ đứng yên.
 if(!land){c.clip(new Path2D('M0 0H863V293H254L254 244L194 225L174 192L85 162L44 128L130 106L133 82L81 49L80 0Z'))}
 const breeze=makeBreeze({img,land,part});
 let last=-10;
 function fit(){riverBox=surface.el.getBoundingClientRect()}
 fit();
 const range=Math.min(1.35,Math.max(0,fx.boatDrift));
 return function draw(t){
   if(!surface.el.isConnected)return;
   if(riverBox.width===0||riverBox.viewport!==w||riverBox.vh!==h){
     fit();riverBox.viewport=w;riverBox.vh=h;
   }
   const a=t*2*Math.PI/Math.max(6,fx.boatPeriod);
   const dx=range*(land?9.1:15.6)*(1-Math.cos(a));
   const u=((land?630:245)+dx)/width,z=land?.35:.56;
   const bob=wave(t,u,z);
   const dy=range*(land?1.12:2.22)*bob;
   const tilt=range*(wave(t,u+.11,z)-wave(t,u-.11,z))*.39;
   vessel.boat.style.transform='translate3d('+(100*dx/vessel.zone[2])+'%,'+(100*dy/vessel.zone[3])+'%,0) rotate('+tilt+'deg)';
   if(t-last<1/Math.max(12,fx.riverFPS)-.003)return;
   last=t;
   breeze(t);
   if(!fx.water)c.drawImage(still,0,0);
   if(fx.water){
     // Chỉ vẽ trong vùng nước, giữ nguyên bờ.
     const step=land?2:4;
     for(let y=0;y<height;y+=step){
       const z=y/height;
       const shift=fx.waveHeight*(.45+z*1.7)*(Math.sin(y*.105-t*1.24)+.54*Math.sin(y*.256+t*1.8));
       const depth=.35*z*wave(t,.66,z);
       c.drawImage(still,-shift,Math.max(0,y+depth),width,step,0,y,width,step);
     }
   }
   for(let j=0;j<glow.height;j+=3){
     const dx2=fx.water?fx.waveHeight*(1.4*Math.sin(j*.28+t*2.3)+1.8*Math.sin(.11*j-t)):0;
     c.drawImage(glow,0,j,lw*2,3,lx+dx-lw+dx2,ly+j+dy*.5,lw*2,3);
   }
   if(!fx.water){
     for(const {x,y,r,light} of lamps){c.drawImage(light,x-r*2,y-r*2);reflection(c,x,y,r,0,1)}
     return;
   }
   // Vệt sóng tỏa hai bên mạn thuyền.
   const bow=(land?751:421)+dx,waterline=(land?29:141)+dy;
   ripple(c,bow,waterline,t,land?33:48,.55);
   ripple(c,(land?539:134)+dx,waterline+(land?13:30),t+1.35,land?42:54,.4);
   for(const {x,y,r,light} of lamps){
     const z=y/height,u=x/width,phase=t*.31+u*5+z;
     const xx=x+Math.sin(phase)*(4+r*.38)+.14*dx,yy=y+wave(t,u,z)*(.72+z*1.95);
     reflection(c,xx,yy,r,t,.58+.38*z);
     ripple(c,xx,yy,t+u*5,r*2.1,.23);
     c.save();c.globalAlpha=.69+Math.min(.14,z*.2);c.translate(xx,yy);c.rotate(.038*wave(t,u+.25,z));c.drawImage(light,-r*2,-r*2);c.restore();
   }
   // Ánh đình làng lấp lánh.
   c.fillStyle='#fff3b1';
   for(let j=0;j<33;j++){
     const z=(j*13%33)/34+.035;
     const x=(land?1190:594)+Math.sin(j*71)*44+5*wave(t,.7,z);
     c.globalAlpha=.32*Math.pow(.5+.5*Math.sin(t*1.84+j*41),2);
     c.fillRect(x,z*height,4+z*14,1.45);
   }
   c.globalAlpha=1;
   waterLights(c,t,width,height,land);
 };
}
function ripple(g,x,y,t,r,alpha){
 g.save();g.strokeStyle='#ffdf96';g.lineWidth=1;
 for(let k=0;k<2;k++){
   const f=(t/4+k*.5)%1;g.globalAlpha=alpha*(1-f);
   g.beginPath();g.ellipse(x,y+1,r*(.48+f),r*(.06+.18*f),0,.1,Math.PI-.1);g.stroke();
 }
 g.restore();
}
function reflection(g,x,y,r,t,alpha){
 g.save();g.globalCompositeOperation='source-over';
 for(let j=0;j<11;j++){
   const p=j/11,dx=wave(t+j*.15,x/900,p)*r*.13;
   const width=r*(.66+.25*Math.sin(t*2.2+j*3))*(1-.5*p);
   g.fillStyle=j%3?'#ffad32':'#fff3a2';g.globalAlpha=alpha*fx.lotusGlow*(1-p)*(.58+.18*Math.sin(j*4+t*2));
   g.fillRect(x+dx-width/2,y+2+j*r*.15,width,Math.max(1,r*.1));
 }
 g.restore();
}
