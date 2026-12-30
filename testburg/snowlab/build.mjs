import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {build} from 'esbuild';
const root=path.dirname(fileURLToPath(import.meta.url)), game=path.resolve(root,'../../v1/js'), test=path.resolve(root,'../src');
const textures=Object.fromEntries(['skin_c.webp','skin_n_s.webp','ice_n_s.webp','ice_d_s.webp','ice_c2_s.webp'].map(n=>[n,'data:image/webp;base64,'+fs.readFileSync(path.resolve(game,'../tex',n)).toString('base64')]));
const plugin={name:'isolated-game-assets',setup(b){
 b.onResolve({filter:/^game\//},a=>({path:path.join(game,a.path.slice(5))}));
 b.onResolve({filter:/^\.\/game\//},a=>({path:path.join(game,a.path.slice(7))}));
 b.onResolve({filter:/^\.\/world\.js$/},a=>((a.importer.startsWith(game)||a.importer.startsWith(test))?{path:path.join(root,'world-stub.mjs')}:undefined));
 b.onLoad({filter:/assets\.js$/},async a=>{if(!a.path.startsWith(game))return;let s=fs.readFileSync(a.path,'utf8');s=s.replace(/export const url = n =>[^;]+;/,'export const url = n => ('+JSON.stringify(textures)+')[art(n)+(HALF.includes(n)?"_s":"")+".webp"];');return {contents:s,loader:'js'};});
}};
const result=await build({entryPoints:[path.join(root,'lab.mjs')],bundle:true,external:['node:module'],format:'esm',target:['safari16','chrome100'],minify:true,write:false,nodePaths:[path.join(root,'node_modules')],plugins:[plugin],legalComments:'eof'});
const code=result.outputFiles[0].text;const html=fs.readFileSync(path.join(root,'shell.html'),'utf8').replace('<!--APP-->',()=>'<script type="module">'+code.replace(/<\/script/gi,'<\\/script')+'</script>');
const target=process.argv[2]||path.join(root,'dist/SnowLab.html');fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,html);console.log(target,Buffer.byteLength(html));
