import { serve } from './browser.mjs';
const s = await serve(8080);
console.log('Testburg is at http://localhost:' + s.address().port);
