// Thuyền, người và đèn cùng một hệ chuyển động. Bóng sáng dịch theo chiều ngang.
function makeBoat(rig) {
 const {land,part,animate,img}=rig;
 const x=land?465:30,y=land?740:1530;
 const zone=[x,y,land?325:435,land?201:260];
 const shape=land?
 'M52 209 L188 210 Q192 129 245 126 L353 124 Q351 108 364 99 Q340 98 343 87 L381 45 Q465 53 407 97 L404 104 Q423 110 426 131 L432 158 L447 183 L462 189 L525 181 L525 129 Q528 78 565 88 L566 107 L576 109 L575 115 Q587 117 585 153 L582 175 L610 173 Q572 236 473 256 L427 264 L433 274 Q406 283 388 277 Q356 295 292 282 L314 268 Q160 292 52 214 Z M531 178 L551 175 L552 171 Q535 164 538 128 L549 116 L548 107 L559 106 L557 93 Q531 92 531 132 Z':
 'M38 274 L229 270 Q235 163 301 160 L418 158 L437 164 Q436 132 453 117 Q419 112 426 95 L474 44 Q546 56 546 69 Q544 88 506 109 L507 120 Q532 126 535 154 L543 205 L563 239 L583 241 L699 228 L702 148 Q700 83 754 95 L758 122 L771 124 L771 133 Q788 141 786 191 L776 221 L822 217 Q765 314 539 337 L544 356 Q529 367 483 365 Q441 388 357 372 L385 352 Q157 383 38 278 Z M709 227 L736 224 L736 216 Q717 204 722 153 L737 132 L737 121 L751 121 L749 100 Q706 95 710 163 Z';
 const outline=new Path2D(shape);
 const base=part('river-fill',zone);
 const c=base.ctx;
 // Lấp cả khoảng giữa đèn và thuyền để nền không lộ viền.
 const patch=new Path2D(land?
  'M35 200 L166 195 L184 116 L310 98 L337 40 L421 32 L468 134 L510 74 L592 78 L622 187 L548 244 L410 302 L164 281 Z':
  'M18 274 L170 249 L230 148 L400 131 L427 33 L550 26 L606 201 L684 202 L698 75 L774 78 L796 195 L835 214 L761 317 L460 397 L152 361 Z');
 let seed=234;
 const noise=()=>((seed=(seed*16807)%2147483647)/2147483647);
 const source=land?[783,817,34,19]:[449,1548,34,55];
 for(let row=0;row<zone[3]*2;row+=4){
  for(let col=0;col<zone[2]*2;col+=55){
   const [sx,sy,width,height]=source;
   c.drawImage(img,sx+noise()*(width-18),sy+noise()*(height-2),18,2,col,row,55,4);
  }
 }
 if(land){
  c.drawImage(img,697,741,26,74,0,0,650,150);
  c.drawImage(img,724,753,18,56,223,28,230,112);
 }
 const shade=c.createLinearGradient(0,0,0,zone[3]*2);
 shade.addColorStop(0,'#071f3455');shade.addColorStop(.57,'#04152740');shade.addColorStop(.77,'#020915bb');shade.addColorStop(1,'#07172a38');
 c.fillStyle=shade;c.fillRect(0,0,zone[2]*2,zone[3]*2);
 const mask=document.createElement('canvas');mask.width=zone[2]*2;mask.height=zone[3]*2;
 const ink=mask.getContext('2d');
 ink.lineJoin='round';ink.strokeStyle=ink.fillStyle='black';
 ink.lineWidth=14;ink.stroke(outline);ink.fill(outline);
 ink.globalAlpha=.36;ink.fill(patch);
 for(let i=8;i>0;i--){ink.globalAlpha=.035+.03*(8-i);ink.lineWidth=14+4*i;ink.stroke(outline)}
 c.globalCompositeOperation='destination-in';c.drawImage(mask,0,0);
 const boat=part('sampan',zone);boat.el.style.willChange='transform';
 const g=boat.ctx;g.save();g.clip(outline,'evenodd');boat.paint();g.restore();
 boat.el.style.transformOrigin='50% 64%';
 return {base:base.el, boat:boat.el, x,y,zone};
}
