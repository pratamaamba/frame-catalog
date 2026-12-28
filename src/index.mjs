import fs from 'node:fs';
const rows=JSON.parse(fs.readFileSync(new URL('../fixtures/frames.json',import.meta.url),'utf8')).frames;
const sleeve=process.argv[2];
for(const row of rows.filter(x=>!sleeve||x.sleeve===sleeve)) console.log(`${row.sleeve} frame ${row.frame}: ${row.caption}`);
