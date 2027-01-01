'use strict';
const card=window.CARD, $=s=>document.querySelector(s), page=document.body;
const nameTo=card.to.trim()||'bạn', writer=card.from.trim()||'Long';
const less=matchMedia('(prefers-reduced-motion:reduce)').matches;
const personalize=s=>s.replaceAll('{ten}',()=>nameTo);
const intro=$('#intro'), gift=$('#giftModal'), send=$('#send'), ending=$('#ending');
const title='Gửi '+nameTo;
let key='bentrang28:'+nameTo+writer, visited=false;
try{visited=sessionStorage.getItem(key)==='yes'}catch{}
const opening=card.intro&&!less&&(!visited||location.hash==='#replay');
page.style.setProperty('--gold',card.accent);
document.title=title+' · 2027';
$('#recipient').textContent=title;
$('#poem').textContent=personalize(card.lines.join('\n'));
$('#title').textContent=title+',';
$('#seal').textContent=Array.from(nameTo.split(/\s+/).pop())[0].toUpperCase();
$('#sign').textContent=card.sign;
$('#autograph').textContent=writer;
$('#intro strong').textContent=nameTo;
if(nameTo.length>9)$('#intro strong').style.fontSize='min(12vw,14dvh)';
const article=$('article');
if(card.voice){
 const a=new Audio(card.voice);a.controls=true;a.preload='none';article.append(a);
}
card.paragraphs.forEach((s,i)=>{
 const p=document.createElement('p');p.textContent=personalize(s);article.append(p);
 if(i===0&&card.photos.length){
  const row=document.createElement('div');row.className='photos';
  card.photos.forEach((url,j)=>{const im=new Image();im.src=url;im.alt='Kỷ niệm '+(j+1);row.append(im)});article.append(row);
 }
});
let seed=1;
for(const ch of nameTo+writer)seed=(seed*31+ch.codePointAt(0))>>>0;
function seeded(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
const map=$('#map'),paper=$('#map canvas'),g=paper.getContext('2d');
paper.width=640;paper.height=220;
g.fillStyle='#ffefcd';
for(let i=0;i<84;i++){g.globalAlpha=seeded();g.fillRect(seeded()*640,seeded()*220,2,2)}
g.globalAlpha=.65;g.strokeStyle=card.accent;g.lineWidth=1.6;g.beginPath();
for(let i=0;i<5;i++){
 const x=13+i*18.5,y=(i%2===0?34:56)+seeded()*19;
 g.lineTo(x*6.4,y*2.2);
 if(i%2){g.fillRect(x*6.4-3,y*2.2-3,6,6);continue}
 const btn=document.createElement('button');btn.textContent='✦';btn.style.left=x+'%';btn.style.top=y+'%';
 btn.setAttribute('aria-label','Ngôi sao '+(1+i/2));btn.setAttribute('aria-pressed','false');
 btn.onclick=()=>{
   map.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   $('#secret').textContent=personalize(card.stars[i/2]);
   $('#secret').scrollIntoView({block:'nearest',behavior:less?'instant':'smooth'});
 };map.append(btn);
}
g.stroke();
if('IntersectionObserver' in window)new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting)$('#autograph').classList.add('write')
},{root:$('#wishText')}).observe($('#autograph'));
let timer,finalTimer;
function reveal(){
 clearTimeout(timer);send.hidden=true;
 gift.showModal();$('#wishText').scrollTop=0;pauseSky();
}
$('#openGift').onclick=()=>{
 if(less)return reveal();
 if(!send.hidden)return;
 send.hidden=false;timer=setTimeout(reveal,1150);
};
send.onclick=reveal;
$('#closeGift').onclick=()=>gift.close();
gift.onclick=e=>{if(e.target===gift){const r=gift.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)gift.close()}};
function done(){ending.hidden=true;page.classList.remove('finale');clearTimeout(finalTimer);$('#openGift').disabled=false}
gift.onclose=()=>{
 $('audio')?.pause();resumeSky();
 if(less)return;
 $('#openGift').disabled=true;page.classList.add('finale');ending.hidden=false;
 ending.textContent='Chúc mừng năm mới, '+nameTo+'!';
 celebrate();finalTimer=setTimeout(done,3400);
};
function skip(){
 if(intro.hidden)return;
 intro.hidden=true;page.classList.remove('opening');page.classList.add('arrived');
 try{sessionStorage.setItem(key,'yes')}catch{}
}
intro.onclick=skip;
if(opening){intro.hidden=false;page.classList.add('opening');setTimeout(skip,4400)}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){skip();done();send.hidden=true;clearTimeout(timer)}
});
document.addEventListener('click',e=>{
 if(gift.open||e.target.closest('button,dialog,#send')||less)return;
 if(!ending.hidden){done();return}
 if(fx.water && e.clientY>h*(wide?.875:.835))dropLight(e.clientX,e.clientY);
 else burst(e.clientX,e.clientY,card.accent,3);
});
$('.save-cover').onclick=async()=>{
 const b=$('.save-cover');
 try{
 await document.fonts.ready;
 const out=document.createElement('canvas');out.width=1080;out.height=1920;
 const c=out.getContext('2d'),im=new Image();im.src=getComputedStyle(document.documentElement).getPropertyValue('--portrait').trim().slice(5,-2);await im.decode();
 c.drawImage(im,0,0,1080,1920);
 c.textAlign='center';c.fillStyle=card.accent;
 function text(s,y,font){c.font=font;c.fillText(s,540,y,980)}
 text(title.toLocaleUpperCase('vi'),718,'500 40px Montserrat');
 text('Chúc Mừng Năm Mới',882,'114px "Great Vibes"');text('2027',1080,'208px Georgia');
 c.fillStyle='#fff3de';card.lines.forEach((s,i)=>text(personalize(s),1158+i*55,'italic 37px Montserrat'));
 c.fillStyle=card.accent;text(writer,1338,'80px "Great Vibes"');
 const a=document.createElement('a');a.href=out.toDataURL();a.download='Ben-Trang-2027.png';a.click();
 }catch{b.textContent='Mở bằng Live Server để lưu ảnh'}
};
