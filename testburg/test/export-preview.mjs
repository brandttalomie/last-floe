// Creates a separate portable HTML file from the built site. Does not edit site/ or publish.
// Run npm run build first, then: node test/export-preview.mjs /path/Testburg-V11.html
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'../site');
const output=process.argv[2]; if(!output) throw Error('Supply a destination');
const data=(name,type)=>'data:'+type+';base64,'+fs.readFileSync(path.join(root,name)).toString('base64');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8'), js=fs.readFileSync(path.join(root,'testburg.js'),'utf8');
const textures=Object.fromEntries(fs.readdirSync(path.join(root,'tex')).filter(n=>n.endsWith('.webp')).map(n=>[n,data('tex/'+n,'image/webp')]));
const old='url=n=>"tex/"+art(n)+(small&&HALF.includes(n)?"_s":"")+".webp?v="+PICS';
if(js.split(old).length!==2) throw Error('Bundled texture loader changed; update export');
js=js.replace(old,'url=n=>('+JSON.stringify(textures)+')[art(n)+(small&&HALF.includes(n)?"_s":"")+".webp"]');
for(const name of ['bagel.woff2','archivo.woff2']) html=html.replace('font/'+name,data('font/'+name,'font/woff2'));
const tag='<script type="module" src="testburg.js"></script>';
if(!html.includes(tag)||/<\/script/i.test(js)) throw Error('Unsafe script substitution');
html=html.replace(tag,()=>'<script type="module">'+js+'</script>');
fs.writeFileSync(output,html);
console.log('Portable build:',output,fs.statSync(output).size,'bytes');
