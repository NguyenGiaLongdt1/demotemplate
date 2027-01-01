// Tọa độ chân chim trong hai tranh gốc. Hai con trên đa, ba con ở bến, một con trên tre.
const craneHomes=[
 [[159,1314],[244,1342],[143,1534],[316,1529],[406,1526],[354,1358]],
 [[163,697],[229,713],[195,844],[312,836],[443,831],[465,727]]
];
const easeCrane=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
function cranePose(i,t){
 const land=wide,home=craneHomes[+land][i],bank=i>=2&&i<=4;
 const sx=riverBox.width/(land?1672:863),sy=riverBox.height/(land?111:293);
 const x0=riverBox.left+home[0]*sx,y0=riverBox.top+(home[1]-(land?830:1530))*sy;
 const s=Math.min(sx,sy)*(land?1.06:1.22)*[1,.88,.99,1.07,.91,.93][i];
 const T=Math.max(23,fx.flightSeconds),time=t%T*30/T;
 const start=5+[.62,0,1.8,1.24,.4,-.92][i],back=19+[1.14,.53,2.53,1.78,0,-1.5][i];
 const take=time-start,ret=time-back;
 let x=x0,y=y0,tilt=0,air=0,dip=0,beat=0,crouch=0,drive=1;
 if(take>=9 && ret<0)return null;
 if(ret>=0 && ret<4){
   // Vào từ trái, hãm cánh rồi hạ chân.
   const r=ret/4,k=1-(1-r)**1.55;
   x=x0-(x0+85*s)*(1-k);
   y=y0-h*(bank?.188:.133)*(1-k)*(1-.28*k);
   tilt=.29*(1-easeCrane((r-.62)/.34));
   air=1-easeCrane((r-.82)/.18);
   beat=ret*5.3+ret*ret*.52+i;
 }else if(ret<0 && take>=0){
   // Cùng hướng chéo qua chữ, từng con lấy đà và lượn theo nhịp riêng.
   const p=take/9,phase=i*1.47;
   const v=p-.032*(1-p)*(1-Math.exp(-16*p));
   const span=w+Math.max(62*s,w*.105)-x0;
   const climb=y0-h*[.056,.018,.165,.113,.077,.035][i];
   const bow=[.052,.024,.054,.015,-.01,.028][i];
   const wind=.009*Math.sin(take*1.62+phase)*Math.sin(Math.PI*v);
   const lift=Math.sin(Math.PI*v)*bow+wind;
   const slope=climb+h*(Math.PI*bow*Math.cos(Math.PI*v)+
      .009*(Math.PI*Math.cos(Math.PI*v)*Math.sin(take*1.62+phase)+
      14.58*Math.cos(take*1.62+phase)*Math.sin(Math.PI*v)));
   beat=take*(6.5+.24*Math.sin(phase))+2.4*(1-Math.exp(-take*2.2))+phase;
   air=easeCrane(take/.44);crouch=1-air;
   drive=1-.89*easeCrane((take-1)/.65)*easeCrane((Math.sin(take*1.88+phase)-.12)/.65);
   x=x0+span*v;
   y=y0-climb*v-h*lift-s*air*(12+1.65*drive*Math.cos(beat));
   tilt=-air*(.68*Math.atan2(slope,span)+.12*Math.exp(-take*1.5));
 }else{
   if(bank){
     const a=ret>=4?ret-4:time;
     const u=a-[0,0,.25,1.39,.82][i];
     dip=easeCrane(u/.94)*(1-easeCrane((u-1.57)/.96));
   }
   if(take<0)crouch=easeCrane(1+take/.42);
   if(ret>=4)crouch=Math.sin(Math.PI*Math.min(1,(ret-4)/.36))*.7;
 }
 return {x,y,s:s*(1-.13*air),drive,air,tilt,beat,dip,crouch,bank};
}
function paintCrane(b,i,t){
 const {x,y,s,air,tilt,beat,dip,crouch,bank}=b,g=ctx;
 const breath=Math.sin(t*2.5+i*1.72);
 const body=-19+(!bank?4*(1-air):0)+4*crouch+3*dip+breath*.65*(1-air);
 const wing=Math.sin(beat)*b.drive,fold=(.5+.5*Math.cos(beat))*b.drive;
 g.save();g.translate(x,y);g.scale(s,s);
 g.lineJoin='round';g.lineCap='round';
 function stroke(color,w){g.strokeStyle=color;g.lineWidth=w;g.stroke()}
 function gold(fill){g.fillStyle=fill;g.fill();stroke('#703909',.75)}
 if(bank && dip>.78){
   const a=(dip-.78)/.22;
   g.save();g.globalAlpha=a*.66;
   for(let k=0;k<2;k++){
     const r=3+((t*12+k*8)%16);
     g.beginPath();g.ellipse(32,4,r,r*.19,0,0,tau);stroke('#ffe092',1.2);
   }
   g.restore();
 }
 g.translate(0,body);g.rotate(tilt);
 for(const sign of [-1,1]){
   const foot=sign*5-27*air,base=-body*(1-air)+4*air;
   g.beginPath();g.moveTo(sign*3,3);g.lineTo(sign*3-2-10*air,base*.55+1);
   g.lineTo(foot,base);g.lineTo(foot+5-9*air,base);
   stroke('#5a3216',2.75);stroke('#ffd575',1.5);
 }
 // Hai cánh cùng nhịp, cổ tay gập khi thu cánh, đầu lông trễ hơn vai.
 function feathers(far,color){
   const k=far?.81:1,side=far?1:-1;
   const wristX=-3-6*fold+side*3,wristY=air*(-10-10*wing+side*4);
   const tipX=-18-12*fold+side*8;
   const tipY=air*k*(-13-24*Math.sin(beat-.36)*b.drive+side*9);
   g.beginPath();g.moveTo(6,-2);
   g.quadraticCurveTo(4,wristY,wristX,wristY);
   g.quadraticCurveTo(wristX-7,wristY,tipX,tipY);
   for(let j=0;j<3;j++){
     const u=.21+j*.18;
     g.lineTo(tipX*(1-u)-1,tipY*(1-u)+3);
     g.lineTo(tipX*(1-u)-6,tipY*(1-u)+4);
   }
   g.quadraticCurveTo(-7,6,6,1);gold(color);
 }
 if(air>.01)feathers(true,'#e6a346');
 const ink=g.createLinearGradient(0,-10,0,10);
 ink.addColorStop(0,'#fffbd6');ink.addColorStop(.52,'#ffdb7c');ink.addColorStop(1,'#cb6e18');
 g.beginPath();g.moveTo(-11,-3);g.lineTo(-28,-6);g.lineTo(-18,0);g.lineTo(-27,3);
 g.quadraticCurveTo(2,13,10,1);g.quadraticCurveTo(8,-10,-11,-3);gold(ink);
 // Cổ uốn xuống, mỏ nghiêng tới mặt nước.
 const hx=12+13*air+10*dip,hy=-19+15*air+dip*(19-body-8)+breath*(1-air)*(1-dip);
 g.beginPath();g.moveTo(6,1);
 g.bezierCurveTo(17,-7+dip*3+air*5,2+16*air+17*dip,hy+3,hx,hy);
 stroke('#90501a',6.6);stroke('#ffe399',5);stroke('#fff7ca',2);
 g.save();g.translate(hx,hy);g.rotate(.88*dip-.08*air);
 g.beginPath();g.moveTo(1,-1.8);g.lineTo(16,.1);g.lineTo(1,1.8);gold('#ffbf4c');
 g.beginPath();g.ellipse(0,0,4.7,3.8,0,0,tau);gold('#fff1ba');
 g.beginPath();g.arc(-1,-2.6,1.9,0,tau);g.fillStyle='#bf3721';g.fill();
 g.beginPath();g.arc(1,-.45,1.2,0,tau);g.fillStyle='#352011';g.fill();g.restore();
 if(air<1){
   g.beginPath();g.moveTo(6,-2);g.quadraticCurveTo(-4,-11,-20,2+breath*.7);
   g.quadraticCurveTo(-1,7,6,-2);gold(ink);
   g.beginPath();g.moveTo(-15,1);g.lineTo(-4,-2);stroke('#c57522',1);
 }
 if(air>.01)feathers(false,ink);
 g.restore();
}
// Cành nằm trong tranh gốc. Khoét đúng đường viền cành trên lớp vẽ hạc.
const perchCuts=[
 ['M-37 9 Q-16 0 0 -6 L10 -11 L14 -8 L10 -4 L34 3 L34 11 L4 2 L-37 18 Z',
  'M-33 -13 Q-9 1 4 -2 L15 -8 L21 -6 L13 -1 L38 6 L38 12 L-6 5 L-33 -6 Z'],
 ['M-30 8 L-2 -3 L21 -10 L20 -6 L3 0 L31 6 L30 12 L0 3 L-30 15 Z',
  'M-30 -9 Q-8 1 4 -3 L21 -14 L23 -11 L10 -1 L32 7 L30 11 L0 3 L-30 -4 Z']
].map(row=>row.map(d=>new Path2D('M-100 -110H100V90H-100Z '+d)));
function perch(i,t,bird){
 const [a,b]=craneHomes[+wide][i],g=ctx,tre=i===5;
 const sx=riverBox.width/(wide?1672:863),sy=riverBox.height/(wide?111:293);
 const x=riverBox.left+a*sx,y=riverBox.top+(b-(wide?830:1530))*sy;
 const breeze=gust(t+.24,a/(wide?1672:863));
 const sway=(tre?3.1:.62)*breeze;
 const near=bird&&Math.abs(bird.x-x)<48*sx&&Math.abs(bird.y-y)<54*sy;
 g.save();g.translate(x,y);g.scale(sx,sy);
 if(tre){
   g.beginPath();g.moveTo(-22,26);g.quadraticCurveTo(-15,5,sway-3,0);
   g.lineTo(25+sway,-10);g.lineWidth=3;g.strokeStyle='#54431a';g.stroke();
   g.lineWidth=1.25;g.strokeStyle='#e2b553';g.stroke();
 }
 if(near){
   const weight=1-bird.air;
   bird.x+=sway*weight;
   g.save();
   if(!tre)g.clip(perchCuts[+wide][i],'evenodd');
   g.scale(1/sx,1/sy);g.translate(-x,-y);
   paintCrane(bird,i,t);g.restore();
 }else if(bird){
   g.save();g.scale(1/sx,1/sy);g.translate(-x,-y);
   paintCrane(bird,i,t);g.restore();
 }
 // Lá ở tiền cảnh vẫn nằm lại khi hạc bay khỏi tổ.
 g.translate(sway,0);g.rotate(.045*breeze);
 g.lineCap='round';
 g.beginPath();g.moveTo(-35,tre?13:6);g.quadraticCurveTo(-21,-2,-17,-13);
 g.quadraticCurveTo(-10,-9,tre?12:5,-3);
 g.strokeStyle='#3e361a';g.lineWidth=2.4;g.stroke();
 g.strokeStyle='#d4a449';g.lineWidth=.9;g.stroke();
 function leaf(x,y,angle,len,width,n){
   g.save();g.translate(x,y);g.rotate(angle+.055*Math.sin(t*2.2+n));
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.38,-width,len,tre?5:1);
   g.quadraticCurveTo(len*.42,width,0,0);
   g.fillStyle=['#495127','#9a792d','#57602a','#ba913c'][n%4];g.fill();
   g.strokeStyle='#302d18';g.lineWidth=.7;g.stroke();
   g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(len*.36,-width*.74,len*.82,tre?2:0);
   g.strokeStyle='#efc36b';g.lineWidth=1;g.stroke();g.restore();
 }
 if(tre){
   [[-17,-13,-1.01,19],[-17,-13,-.45,23],[-17,-13,.29,24],[-17,-13,1.01,21],[-6,-8,.22,24],[5,-5,.85,21],[7,-5,-.72,17],[-21,-5,2.15,24]].forEach(([X,Y,A,L],n)=>leaf(X,Y,A,L,4.9,n));
 }else{
   [[-19,-10,-2.2],[-17,-13,-.69],[-17,-13,.15],[-12,-10,1.3],[-6,-7,.1],[-4,-6,.86],[0,-5,-.4],[-23,-4,2.8],[-24,-3,1.7]].forEach(([X,Y,A],n)=>leaf(X,Y,A+(i?.19:0),9+n%3,5,n+i));
 }
 g.restore();
}
function flock(t){
 if(!riverBox||riverBox.width<=0)return;
 fallingStarlight(t);
 for(let i=0;i<Math.min(6,fx.birdCount);i++){
   const bird=cranePose(i,t);
   if(i===0||i===1||i===5)perch(i,t,bird);
   else if(bird)paintCrane(bird,i,t);
 }
}
