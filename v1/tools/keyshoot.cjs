// Opens tools/keyart.js in a browser and saves what it gives back. Run by tools/keyart.sh
const need=require('module').createRequire(require('path').resolve(process.env.BUILD)+'/x.js'),p=need('puppeteer-core'),http=require('http'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'..'),[,,dir,w,h,d,tag]=process.argv;
(async()=>{const s=http.createServer((q,r)=>{const u=q.url.split('?')[0];try{if(u==='/')return r.setHeader('content-type','text/html'),r.end('<!DOCTYPE html><body style="margin:0"><canvas id="view" style="position:fixed;inset:0;width:100%;height:100%"></canvas><script type="module" src="/k.js"></script>');
if(u==='/k.js')return r.setHeader('content-type','text/javascript'),r.end(fs.readFileSync(dir+'/k.js'));r.end(fs.readFileSync(path.join(ROOT,u)))}catch{r.statusCode=404;r.end()}});await new Promise(r=>s.listen(0,r));
const b=await p.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],protocolTimeout:600000}),g=await b.newPage();
g.on('pageerror',e=>console.log('ERR',e.message,e.stack?.slice(0,400)));g.on('console',m=>m.type()==='error'&&console.log(m.text().slice(0,200)));
await g.setViewport({width:+w,height:+h,deviceScaleFactor:+d});await g.goto(`http://localhost:${s.address().port}/`);await g.waitForFunction('window.__ready',{timeout:60000});
const o=await g.evaluate((w,h)=>__shoot(w,h),+w,+h);for(const k in o)fs.writeFileSync(`${dir}/${k}${tag}.png`,Buffer.from(o[k].split(',')[1],'base64'));await b.close();s.close()})().catch(e=>{console.log(e.message);process.exit(1)})
