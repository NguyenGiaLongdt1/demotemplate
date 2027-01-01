// Gió đi từ trái sang phải. Tán lá phản ứng trước mặt nước gần bờ.
function gust(t,u){
 const a=t*tau/Math.max(2,fx.wavePeriod)-u*5.9;
 return Math.min(2,fx.windStrength)*(.68*Math.sin(a)+.22*Math.sin(1.76*a+.6)+.1*Math.sin(3.2*a));
}
function makeBreeze({img,land,part}){
 if(!fx.windStrength)return ()=>{};
 // Tách các chùm lá, giữ gốc cây và bờ đá đứng yên.
 const groups=land?[
 [0,598,168,91,3],[133,624,156,76,3],[380,666,180,129,4.6],
 [0,818,101,94,3],[395,782,94,43,1.6],[855,773,98,52,2],[83,875,159,55,2]
 ]:[
 [0,1222,169,87,3],[112,1214,182,89,3.5],[225,1279,112,70,3],
 [275,1291,153,166,5],[0,1569,131,112,3.6],[205,1468,89,52,2],
 [352,1461,75,59,2],[761,1421,102,110,3],[78,1708,157,93,2]
 ];
 const nodes=groups.map(([x,y,a,b,power])=>{
   const {el,paint}=part('leaves',[x,y,a,b]);paint();
   const mask='radial-gradient(ellipse closest-side,black 46%,transparent 100%)';
   Object.assign(el.style,{maskImage:mask,webkitMaskImage:mask,transformOrigin:'50% 97%'});
   return {el,power,u:(x+a/2)/img.naturalWidth,b};
 });
 return t=>{
   for(const {el,power,u,b} of nodes){
     const bend=power*gust(t+.24,u);
     el.style.transform='skewX('+(-bend/b)+'rad) translateY('+(Math.abs(bend)*.23)+'%)';
   }
 };
}
