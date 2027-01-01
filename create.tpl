<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Soạn thiệp · 2027</title>
<style>
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at top left,#162d51,#070c1c 67%);color:#f7ecd6;font:15px/1.5 system-ui,sans-serif}main{display:grid;grid-template-columns:1fr 390px;max-width:1050px;margin:auto;gap:6vw;padding:36px 24px}h1{font:normal 38px Georgia;color:#ffda90;margin:0 0 16px}label{display:block;margin:12px 0 4px}input,textarea,button,select{font:inherit;color:inherit;padding:10px 12px;background:#101d35;border:1px solid #ffffff36;border-radius:10px;width:100%;min-width:0}textarea{resize:vertical;line-height:1.6}button{cursor:pointer;background:#ffda90;color:#101931;font-weight:600;margin:14px 0}button.secondary{background:#182d48;color:#ffda90}section{min-width:0}aside{align-self:start;position:sticky;top:16px}iframe{width:100%;height:min(82vh,840px);border:1px solid #d3b06888;border-radius:22px;background:#040815}small{color:#b7c7de}summary{cursor:pointer;color:#ffda90}details{margin:14px 0}#qr img{max-width:100%}input[type=checkbox]{width:auto} @media(max-width:820px){main{display:block;padding:20px}aside{position:static;max-width:400px;margin:auto}}
</style>
<main><section><h1>Bến trăng · 2027</h1><small>Soạn riêng trên máy. Điền tên rồi dùng {ten} trong thư để tự thay tên người nhận.</small>
<label for="to">Người nhận</label><input id="to" maxlength="40">
<label for="from">Người gửi</label><input id="from" maxlength="50">
<label for="tone">Màu nhấn</label><select id="tone"><option value="#ffdc91">Vàng champagne</option><option value="#ffc1cb">Hồng đào</option><option value="#a5efdc">Xanh ngọc</option></select>
<label for="front">Hai dòng ngoài bìa</label><textarea id="front" rows="2"></textarea>
<label for="bodyText">Lời chúc · cách một dòng giữa các đoạn</label><textarea id="bodyText" rows="9"></textarea>
<label for="stars">Ba lời nhắn trong chòm sao · mỗi dòng một lời</label><textarea id="stars" rows="5"></textarea><label for="sign">Lời kết</label><input id="sign">
<label><input type="checkbox" id="start" checked> Pháo hoa ghép tên lúc mở thiệp</label>
<details><summary>Thêm ảnh kỷ niệm và lời chúc bằng giọng nói</summary>
<label>Chọn tối đa 5 ảnh<input id="images" type="file" multiple accept="image/jpeg,image/png,image/webp"></label>
<label>Chọn bản ghi âm<input id="sound" type="file" accept="audio/*"></label><small>Ảnh và âm thanh sẽ được nhúng vào thiệp. Tổng dung lượng tối đa 12 MB.</small></details>
<div id="status" role="status"></div>
<button id="preview" class="secondary">Xem thử từ đầu</button><button id="download">Xuất thiệp HTML</button>
<small>File xuất có thể mở độc lập. Nếu đăng lên GitHub Pages công khai, bất kỳ ai có đường dẫn đều xem được nội dung.</small>
<details><summary>Tạo mã QR sau khi đăng thiệp</summary><label>Đường dẫn HTTPS của thiệp đã đăng<input type="url" id="url" placeholder="https://..."></label><button id="make">Tạo mã QR</button><div id="qr"></div></details>
</section><aside><iframe sandbox="allow-scripts allow-downloads" title="Xem thử thiệp"></iframe></aside></main>
<script src="qrcode.js"></script><script src="config.js"></script><script>
const template=new TextDecoder().decode(Uint8Array.from(atob('BASE64_TEMPLATE'),c=>c.charCodeAt(0)));
const el=id=>document.getElementById(id),frame=document.querySelector('iframe');
for(const key of ['to','from','sign'])el(key).value=CARD[key];
el('stars').value=CARD.stars.join('\n');el('front').value=CARD.lines.join('\n');el('bodyText').value=CARD.paragraphs.join('\n\n');el('tone').value=CARD.accent;el('start').checked=CARD.intro;
function read(file){return new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=fail;r.readAsDataURL(file)})}
async function build(){
 const pics=[...el('images').files],voice=el('sound').files[0];
 if(pics.length>5||[...pics,voice].reduce((sum,f)=>sum+(f?.size||0),0)>12*1024*1024)throw Error('Hãy chọn tối đa 5 ảnh và tổng dung lượng dưới 12 MB.');
 const cfg={stars:el('stars').value.trim().split('\n'),to:el('to').value.trim(),from:el('from').value.trim(),lines:el('front').value.trim().split('\n'),paragraphs:el('bodyText').value.trim().split(/\n\s*\n/),sign:el('sign').value,accent:el('tone').value,intro:el('start').checked,photos:await Promise.all(pics.map(read)),voice:voice?await read(voice):''};
 if(cfg.stars.length!==3||cfg.stars.some(x=>!x.trim()))throw Error("Nhập đủ ba dòng cho ba ngôi sao.");
 if(!cfg.to||!cfg.from||cfg.lines.length!==2||!cfg.paragraphs[0])throw Error('Điền đủ tên, hai dòng ngoài bìa và lời chúc nhé.');
 return template.replace('CARD_CONFIG_HERE',()=>JSON.stringify(cfg).replaceAll('<','\\u003c'));
}
async function act(download=false,scroll=false){
 try{el('status').textContent='';const html=await build();
 if(download){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));a.download='index.html';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6000);}
 else{frame.srcdoc=html;if(scroll&&innerWidth<820)frame.scrollIntoView();}
 }catch(e){el('status').textContent=e.message;}
}
el('preview').onclick=()=>act(false,true);el('download').onclick=()=>act(true);
el('make').onclick=()=>{try{const u=new URL(el('url').value);if(u.protocol!=='https:')throw Error();const q=qrcode(0,'M');q.addData(u.href);q.make();const a=document.createElement('a');a.href=q.createDataURL(6,24);a.download='QR-2027.gif';const img=new Image();img.src=a.href;img.alt='Chạm để lưu QR';a.append(img);el('qr').replaceChildren(a,' Chạm vào mã để lưu.');}catch{el('qr').textContent='Kiểm tra lại đường dẫn HTTPS.'}};
act();
</script></html>
