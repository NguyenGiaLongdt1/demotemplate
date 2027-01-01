# -*- coding: utf-8 -*-
from pathlib import Path
import base64,re,zipfile
r=Path(__file__).resolve().parent
enc=lambda b:base64.b64encode(b).decode()
s=(r/'index.html').read_text(encoding='utf-8')
css=(r/'style.css').read_text(encoding='utf-8')
for f in (r/'fonts').glob('*.woff2'):css=css.replace('fonts/'+f.name,'data:font/woff2;base64,'+enc(f.read_bytes()))
for f in (r/'fonts').glob('*.txt'):css+='\n/* '+f.read_text(encoding='utf-8').replace('*/','* /')+' */'
s=s.replace('<link rel="stylesheet" href="style.css?v=28">','<style>'+css+'</style>')
s=re.sub(r'<script src="([^"?]+)(?:\?v=\d+)?"></script>',lambda m:'<script>'+('window.CARD=CARD_CONFIG_HERE;' if m[1]=='config.js' else (r/m[1]).read_text(encoding='utf-8'))+'</script>',s)
for file in ["moon.webp","river.webp"]:s=s.replace(file,"data:image/webp;base64,"+enc((r/file).read_bytes()))
(r/'create.html').write_text((r/'create.tpl').read_text(encoding='utf-8').replace('BASE64_TEMPLATE',enc(s.encode())),encoding='utf-8')
(r/'Ben-Trang-V28.html').write_text(s.replace('window.CARD=CARD_CONFIG_HERE;', (r/'config.js').read_text(encoding='utf-8')),encoding='utf-8')
