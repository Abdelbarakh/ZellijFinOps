import fs from 'node:fs';
import {parse,analyze} from '../src/engine.mjs';
try{const [file,budget='0']=process.argv.slice(2);if(!file||!Number.isFinite(Number(budget))||Number(budget)<0)throw Error('Usage: npm run cli -- billing.csv 1000');if(fs.statSync(file).size>10*1024*1024)throw Error('10 MB limit');console.log(JSON.stringify(analyze(parse(fs.readFileSync(file,'utf8')),Number(budget)),null,2))}catch(e){console.error(e.message);process.exitCode=1}
