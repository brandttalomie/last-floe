import { serve, launch, open } from './browser.mjs';
import fs from 'fs';
const s=await serve(),b=await launch(),p=await open(b,'http://localhost:'+s.address().port+'/');
console.log(await p.evaluate(fs.readFileSync(process.argv[2],'utf8')),p.errors);
await b.close();s.close();
