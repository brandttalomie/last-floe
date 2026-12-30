// Deterministic V11 visual evidence. Run after build: node test/compare-finish.mjs /path/to/output
// Optional third argument points at the preserved V10 site for an exact legacy check.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { serve, launch, open } from './browser.mjs';
const out = path.resolve(process.argv[2] || 'test/out/finish');
fs.mkdirSync(out, { recursive: true });
const server = await serve(), url = 'http://localhost:' + server.address().port + '/';
const oldRoot = process.argv[3] && path.resolve(process.argv[3]);
let old;
if (oldRoot) {
  old = http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const f = path.join(oldRoot, pathname === '/' ? 'index.html' : pathname);
    if (!f.startsWith(oldRoot + path.sep) || !fs.existsSync(f)) return res.writeHead(404).end();
    res.setHeader('content-type', {'.html':'text/html','.js':'text/javascript','.webp':'image/webp','.woff2':'font/woff2'}[path.extname(f)] || 'application/octet-stream');
    res.end(fs.readFileSync(f));
  });
  await new Promise(resolve => old.listen(0, resolve));
}
const browser = await launch();
const cases = [
  {name:'dusk', hour:'dusk', width:900, height:640, look:null},
  {name:'day', hour:'day', width:900, height:640, look:null},
  {name:'night', hour:'night', width:900, height:640, look:null},
  {name:'cloth', hour:'day', width:900, height:640, look:[0,2.4,2.8]},
  {name:'mobile', hour:'dusk', width:390, height:760, touch:true, look:null}
];
const results=[];
const wanted = process.env.TB_CASES?.split(',');
const selected = wanted ? cases.filter(c => wanted.includes(c.name)) : cases;
const sameScene = (a,b) => JSON.stringify(a.camera) === JSON.stringify(b.camera) &&
  JSON.stringify(a.birds) === JSON.stringify(b.birds) &&
  ['calls','triangles','points','lines','pr'].every(k=>a.info[k]===b.info[k]);
try {
  for (const sc of selected) {
    const row={name:sc.name, width:sc.width, height:sc.height, modes:{}, parity:{}};
    results.push(row);
    for (const mode of ['off','on', ...(old ? ['v10']:[])]) {
      const p=await open(browser, mode==='v10' ? 'http://localhost:'+old.address().port+'/' : url, sc);
      const data=await p.evaluate(async ({sc,mode})=>{
        const T=testburg; seed(99);
        if(mode!=='v10') T.set('finish', mode==='on');
        T.set('outfits',false); T.reset(); T.plain();
        T.birds.forEach(b=>b.think=99); T.weather('clear'); T.hour(sc.hour); T.look=sc.look;
        const jpg=T.step(1/60,40), info=T.info();
        const gl=document.getElementById('view').getContext('webgl2'), px=new Uint8Array(4);
        // Same simulation and camera progression in each mode. Software renderer timing only.
        let ms=[];
        for(let i=0;i<3;i++){const t=performance.now();T.step(1/60,1);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);ms.push(performance.now()-t);}
        return {jpg, info, ms, glError:gl.getError(), camera:T.cam.position.toArray(), birds:T.birds.map(b=>[b.x,b.z]), finish:T.U.uF3.value.w};
      },{sc,mode});
      const {jpg,...meta}=data;
      fs.writeFileSync(path.join(out,sc.name+'-'+mode+'.jpg'),Buffer.from(jpg.split(',')[1],'base64'));
      row.modes[mode]={...meta,errors:p.errors};
      if(mode!=='off') {
        const a = row.modes.off, b = row.modes[mode];
        const legacy = 'data:image/jpeg;base64,' + fs.readFileSync(path.join(out,sc.name+'-off.jpg')).toString('base64');
        const diff = await p.evaluate(async ([x,y]) => {
          const read=async src=>{const image=new Image();image.src=src;await image.decode();const c=document.createElement('canvas');c.width=image.width;c.height=image.height;const ctx=c.getContext('2d');ctx.drawImage(image,0,0);return ctx.getImageData(0,0,c.width,c.height).data};
          const [u,v]=await Promise.all([read(x),read(y)]);
          let sum=0;for(let i=0;i<u.length;i+=4)for(let c=0;c<3;c++)sum+=Math.abs(u[i+c]-v[i+c]);
          return sum/(u.length*.75);
        },[legacy,jpg]);
        row.parity[mode]={scene:sameScene(a,b), meanPixelDelta:diff};
        if(!row.parity[mode].scene || (mode==='v10' ? diff>.35 : diff<.5)) throw Error('Comparison gate failed: '+sc.name+' '+mode+' '+JSON.stringify(row.parity[mode]));
      }
      fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));
      await p.close();
      console.log(sc.name,mode,JSON.stringify(row.modes[mode]));
      if(p.errors.length || data.glError) throw Error('Render error in '+sc.name+' '+mode);
    }
  }
} finally {
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));
  await browser.close(); server.close(); old?.close();
}
