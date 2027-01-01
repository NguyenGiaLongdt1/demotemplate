// Đường bao riêng cho từng tranh. Hệ tọa độ gấp đôi điểm ảnh nguồn.
function makeGoat(rig) {
 const {land,part,animate}=rig;
 const x=land?220:260,y=land?60:70;
 const head=land?
 'M104 263 Q103 255 121 254 L149 231 Q138 196 175 197 C186 115 271 77 345 84 Q521 52 591 221 C619 287 694 247 661 210 L651 204 Q692 193 683 242 C669 301 584 294 548 232 Q495 155 425 153 C498 215 441 318 379 308 L350 305 Q382 306 415 335 L416 399 L80 400 L63 369 Q144 337 130 303 Q104 307 104 263Z M305 236 L333 191 L300 198 L348 169 C452 176 444 302 370 290 L357 290 L334 267 L286 242 Z':
 'M93 238 Q91 224 119 222 L141 200 Q130 163 166 170 C183 94 249 53 328 54 C465 28 544 105 580 196 C610 259 683 213 652 177 L641 172 Q676 153 675 205 C672 257 594 272 539 206 Q484 122 411 121 C489 193 420 294 363 278 L344 271 Q400 298 408 320 L409 378 L66 378 L47 347 Q116 309 120 271 Q92 273 93 238Z M292 205 L317 161 L275 171 L332 139 C427 140 439 274 358 262 L343 259 L319 234 L272 212 Z';
 const pivot=land?[252,270]:[240,239];
 const zone=[x,y,360,205];
 // Lấp phần trăng sau đầu và cặp sừng.
 const plate=part('moon-fill',zone);
 const c=plate.ctx;
 // Giữ vân trăng tự nhiên bằng cách ghép các mảng sáng nhỏ ở rìa.
 const px=land?199:240,py=land?126:129;
 // Dùng dải trăng bên trái khuôn mặt. Lật xen kẽ để nối vân liên tục.
 for(let i=0;i<8;i++){
   c.save();c.translate(i*94+(i%2?94:0),0);c.scale(i%2?-1:1,1);
   c.drawImage(rig.img,px,py,45,117,0,0,94,410);c.restore();
 }
 const tone=c.createLinearGradient(0,0,0,300);
 tone.addColorStop(0,'#fff4cfcc');tone.addColorStop(.42,'#ffdc8c99');tone.addColorStop(1,'#efb35f3d');
 c.fillStyle=tone;c.fillRect(0,0,720,410);
 c.globalCompositeOperation='destination-in';
 const m=document.createElement('canvas');m.width=720;m.height=410;
 const mask=m.getContext('2d');
 mask.fillStyle='#000';mask.strokeStyle='#000';mask.lineJoin='round';
 mask.lineWidth=18;mask.fill(new Path2D(head),'evenodd');mask.stroke(new Path2D(head));
 for(let i=8;i>0;i--){mask.globalAlpha=.04+.038*(8-i);mask.lineWidth=18+6*i;mask.stroke(new Path2D(head))}
 c.drawImage(m,0,0);
 c.globalCompositeOperation='source-over';
 fadeLayer(c,land?268:237,land?312:285);
 const headLayer=part('goat-head',zone);
 const g=headLayer.ctx;
 g.save();g.clip(new Path2D(head),'evenodd');headLayer.paint();g.restore();
 fadeLayer(g,land?309:278,land?395:370);
 const tilt=Math.min(10,Math.max(0,fx.goatAngle));
 headLayer.el.style.transformOrigin=pivot[0]/720*100+'% '+pivot[1]/410*100+'%';
 const poses=[[0,0],[.1,0],[.28,1],[.37,.95],[.44,1],[.65,.2],[.77,0],[1,0]];
 animate(headLayer.el,poses.map(([offset,f])=>({offset,transform:'rotate('+(f*tilt)+'deg)',easing:'cubic-bezier(.4,0,.33,1)'})),fx.goatPeriod);
}
function fadeLayer(g,top,bottom){
 const fade=g.createLinearGradient(0,top,0,bottom);
 fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');
 g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,720,410);
 g.globalCompositeOperation='source-over';
}
