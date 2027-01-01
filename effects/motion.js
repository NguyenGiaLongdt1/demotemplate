// Dựng lớp nhỏ một lần, không đọc điểm ảnh trong từng khung hình.
(()=>{
 if(less||(!fx.goatAngle&&!fx.boatDrift&&!fx.water)||!Element.prototype.animate)return;
 const media=matchMedia('(orientation:landscape)');
 let generation=0,animations=[];
 function sync(){
   const paused=document.hidden||gift.open||!intro.hidden||!ending.hidden;
   animations.forEach(a=>paused?a.pause():a.play());
 }
 const watch=new MutationObserver(sync);
 for(const el of [intro,gift,ending])watch.observe(el,{attributes:true,attributeFilter:['hidden','open']});
 document.addEventListener('visibilitychange',sync);
 async function mount(){
   riverBox=null;riverScene=null;
   const id=++generation,land=media.matches;
   animations.forEach(a=>a.cancel());animations=[];
   document.querySelectorAll('.motion-parts').forEach(el=>el.remove());
   const img=new Image();
   const source=getComputedStyle(document.querySelector('.art')).backgroundImage;
   img.src=source.slice(5,-2);
   try{await img.decode()}catch{return}
   if(id!==generation)return;
   const W=img.naturalWidth,H=img.naturalHeight;
   let holder;
   function attach(target){
     holder=document.createElement('div');holder.className='motion-parts';
     holder.classList.add(target==='.art'?'upper-layer':'lower-layer');
     document.querySelector('.scene').append(holder);
   }
   function part(name,[x,y,width,height]){
     const el=document.createElement('canvas');
     el.width=width;el.height=height;el.className=name;
     el.style.cssText='position:absolute;left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+width/W*100+'%;height:'+height/H*100+'%';
     const ctx=el.getContext('2d');ctx.scale(.5,.5);
     holder.append(el);
     return {el,ctx,paint:()=>ctx.drawImage(img,x,y,width,height,0,0,width*2,height*2)};
   }
   function animate(el,keys,duration){
     const a=el.animate(keys,{duration:Math.max(duration,3)*1000,iterations:Infinity});
     animations.push(a);
   }
   const rig={img,land,part,animate};
   attach('.art');if(fx.goatAngle)makeGoat(rig);
   if(!land)attach('.water');
   if(fx.boatDrift||fx.water){
      const vessel=makeBoat(rig);
      riverScene=prepareRiver(rig,vessel);
   }
   sync();
 }
 media.addEventListener('change',mount);
 mount();
})();
