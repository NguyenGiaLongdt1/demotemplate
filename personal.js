const cfg=window.CARD, find=id=>document.getElementById(id);
const intro=find('intro'), envelope=find('envelope'), openButton=find('openGift');
const who=cfg.to.trim()||'bạn', sender=cfg.from.trim()||'Một người bạn';
root.style.setProperty('--accent',cfg.accent);
document.title='Gửi '+who+' · Happy New Year 2027';
find('recipient').textContent='Gửi '+who;
find('title').textContent='Gửi '+who+',';
find('line1').textContent=cfg.lines[0];find('line2').textContent=cfg.lines[1];
document.querySelector('.note').textContent='Gửi '+who;
document.querySelector('.credit-name').textContent=sender;
document.querySelector('.credit-label').textContent='Từ';
letter.replaceChildren();
function add(tag,txt,cls=''){
    const el=document.createElement(tag);el.textContent=txt;el.className=cls;letter.append(el);return el;
}
if(cfg.voice){const audio=add('audio','');audio.controls=true;audio.src=cfg.voice;audio.preload='none';audio.setAttribute('aria-label','Lời chúc bằng giọng nói');giftModal.addEventListener('close',()=>audio.pause());}
for(const [i,para] of cfg.paragraphs.entries()){
    add('p',para.replaceAll('{ten}',()=>who));
    if(i===0&&cfg.photos.length){
        const strip=add('div','','memories');
        cfg.photos.forEach((url,i)=>{const img=new Image();img.alt='Kỷ niệm '+(i+1);img.src=url;img.onload=updateHint;strip.append(img);});
    }
}
add('p',cfg.sign,'regards');const autograph=add('div',sender,'autograph');
if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(entries=>{
        if(entries[0].isIntersecting)autograph.classList.add('signed');
    },{root:letter});
    observer.observe(autograph);
}
const horizon=document.querySelector('.horizon');
function reflectSky(x,color){
    if(reduced||quality<.7||!horizon.animate)return;
    horizon.style.background='radial-gradient(ellipse at '+(100*x/width)+'% 32%,'+color+'35,transparent 61%)';
    horizon.getAnimations().forEach(a=>a.cancel());
    horizon.animate([{opacity:.05},{opacity:.85,offset:.12},{opacity:0}],{duration:740});
}
let pending=0;
function reveal(){
    clearTimeout(pending);pending=0;envelope.hidden=true;
    if(!giftModal.open)giftModal.showModal();
    letter.scrollTop=0;syncAnimation();requestAnimationFrame(updateHint);
}
function openEnvelope(){
    if(pending||giftModal.open)return;
    if(reduced)return reveal();
    envelope.hidden=false;
    pending=setTimeout(reveal,1330);
}
envelope.onclick=reveal;
document.addEventListener('keydown',e=>{
    if(pending&&e.key==='Escape'){clearTimeout(pending);pending=0;envelope.hidden=true;openButton.focus();}
    if(!intro.hidden&&e.key==='Escape')finishIntro();
});
let introFrame=0;
function finishIntro(){
    if(intro.hidden)return;
    cancelAnimationFrame(introFrame);intro.hidden=true;
    document.body.classList.remove('opening');openButton.removeAttribute('inert');
    document.body.classList.add('arrive');
    nextRocket=elapsedScene+.5;
    try{sessionStorage.setItem('viewed-'+who,'yes');}catch{}
}
function constellation(){
    if(intro.hidden)return;
    const field=intro.querySelector('canvas'),ctx=field.getContext('2d');
    const w=Math.min(760,innerWidth),h=Math.min(230,innerHeight*.38),d=Math.min(2,devicePixelRatio||1);
    field.width=w*d;field.height=h*d;field.style.width=w+'px';field.style.height=h+'px';ctx.scale(d,d);
    const mask=document.createElement('canvas');mask.width=w;mask.height=h;
    const g=mask.getContext('2d');g.textAlign='center';g.textBaseline='middle';
    const name=who.toLocaleUpperCase('vi');
    g.font='700 100px Montserrat,sans-serif';
    const size=Math.min(h*.61,w*86/g.measureText(name).width);
    const font='700 '+size+'px Montserrat,sans-serif';g.font=font;g.fillText(name,w/2,h/2);
    const pixels=g.getImageData(0,0,w,h).data,pts=[];
    for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3)if(pixels[(y*w+x)*4+3]>100){
        pts.push([x,y,random(-w*.6,w*.6),random(-h,h),Math.random()]);
    }
    const start=performance.now();
    function frame(now){
        const t=(now-start)/1000;
        if(t>=4.6)return finishIntro();
        ctx.clearRect(0,0,w,h);
        const spread=(1-Math.min(1,Math.max(0,(t-.72)/1.36)))**3+Math.max(0,t-3.52)**2;
        if(t>.72){
            ctx.fillStyle=cfg.accent;
            for(const [x,y,dx,dy,f] of pts){
                ctx.globalAlpha=Math.max(0,1-spread)*Math.min(1,spread*52)*(.55+.45*f);
                ctx.fillRect(x+dx*spread,y+dy*spread,1.3+f,1.3+f);
            }
            ctx.globalAlpha=Math.max(0,Math.min(1,(t-1.65)*3,(3.65-t)*4));
            ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=font;
            const ink=ctx.createLinearGradient(0,h*.22,0,h*.78);
            ink.addColorStop(0,'#fffcde');ink.addColorStop(.5,cfg.accent);ink.addColorStop(1,'#d99132');
            ctx.fillStyle=ink;ctx.fillText(name,w/2,h/2);
        }
        introFrame=requestAnimationFrame(frame);
    }
    introFrame=requestAnimationFrame(frame);
}
function welcome(){
    let seen=false;try{seen=!!sessionStorage.getItem('viewed-'+who);}catch{}
    if(!cfg.intro||reduced||(seen&&location.hash!=='#replay'))return;
    document.body.classList.add('opening');intro.hidden=false;openButton.setAttribute('inert','');
    intro.onclick=finishIntro;
    setTimeout(()=>{
        if(!intro.hidden){
            createExplosion(width*.18,height*.36,gold,false,'willow');
            createExplosion(width*.82,height*.62,'#F98B9D',false,'chrysanthemum');
        }
    },2000);
    for(const [x,y,color] of [[.22,.28,gold],[.78,.28,'#F98B9D'],[.5,.17,'#FFE9AF']]){
        rockets.push({x:x*width,y:height,target:y*height,speed:(1-y)*height/.94,color,im:streakSprite(color)});
    }
    document.fonts.load('700 48px Montserrat',who).then(constellation,constellation);
    setTimeout(finishIntro,5600);
}
// Lưu bản bìa 9:16 bằng canvas, dùng lại SVG của thiệp.
async function saveCover(){
    await document.fonts.ready;
    const page=document.createElement('canvas');page.width=1080;page.height=1920;
    const c=page.getContext('2d'),bg=c.createLinearGradient(0,0,0,1920);
    bg.addColorStop(0,'#05091e');bg.addColorStop(.65,'#14284d');bg.addColorStop(1,'#040817');
    c.fillStyle=bg;c.fillRect(0,0,1080,1920);c.strokeStyle=cfg.accent;c.lineWidth=2;
    c.strokeRect(42,42,996,1836);c.strokeRect(54,54,972,1812);
    for(let i=0;i<270;i++){c.globalAlpha=random(.18,.76);c.fillStyle='#fff5dc';c.beginPath();c.arc(random(65,1015),random(70,1840),random(.6,3),0,Math.PI*2);c.fill();}
    c.globalAlpha=1;c.textAlign='center';c.fillStyle=cfg.accent;
    const svg=document.querySelector('.guardian svg').cloneNode(true);
    svg.setAttribute('xmlns','http://www.w3.org/2000/svg');svg.setAttribute('width','660');svg.setAttribute('height','590');
    svg.querySelector('.trace')?.remove();
    const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));
    await img.decode();c.drawImage(img,210,230,660,590);
    function text(str,y,font){c.font=font;c.fillText(str,540,y,886);}
    text('✦   GỬI '+who.toLocaleUpperCase('vi')+'   ✦',185,'500 46px Montserrat');
    text('Happy New Year',960,'142px "Great Vibes"');text('2027',1205,'900 265px Montserrat');
    c.fillStyle='#fff2d8';cfg.lines.forEach((s,i)=>text(s,1360+i*66,'italic 39px Montserrat'));
    c.fillStyle=cfg.accent;text('✦',1570,'48px serif');text(sender,1740,'100px "Great Vibes"');
    const link=document.createElement('a');link.href=page.toDataURL('image/png');link.download='Thiep-2027.png';link.click();
}
const save=add('button','Lưu ảnh thiệp','save-cover');
save.onclick=()=>saveCover().catch(()=>save.textContent='Thử lưu ảnh lại');
initScene();welcome();
// Độ sâu nhẹ cho bầu trời khi dùng chuột.
if(!reduced && matchMedia('(pointer:fine)').matches){
    const sky=find('stars');
    let tick=0;
    window.addEventListener('pointermove',e=>{
        if(tick||giftModal.open||!intro.hidden)return;
        tick=requestAnimationFrame(()=>{
            tick=0;
            sky.style.transform='translate3d('+((e.clientX/width-.5)*12)+'px,'+((e.clientY/height-.5)*8)+'px,0)';
        });
    },{passive:true});
}
