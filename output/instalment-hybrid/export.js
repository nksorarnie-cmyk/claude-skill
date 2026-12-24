// Usage: NODE_PATH=$(npm root -g) node export.js "$PWD" [static neo balak soulneo soul stova cover plans]
const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2];
  const all = ['cover','plans','static','neo','balak','soulneo','soul','stova'];
  const args = process.argv.slice(3);
  const names = args.length ? args : all;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:1080,height:1350}, deviceScaleFactor:1 });
  for (const n of names) {
    const isPage = n==='cover'||n==='plans';
    await p.goto(`file://${dir}/card.html?${isPage?'t='+n:'p='+n}`, { waitUntil:'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const o = await p.evaluate(() => ({
      cardH: document.querySelector('.card').scrollHeight,
      pillOverflow: [...document.querySelectorAll('.pill')].filter(e=>e.scrollWidth>e.clientWidth+1).length,
      noteBottom: (()=>{const e=document.querySelector('.note');return e?Math.round(e.getBoundingClientRect().bottom):null})()
    }));
    console.log(n, JSON.stringify(o));
    await p.screenshot({ path:`${dir}/export/${n}-4x5.png` });
  }
  await b.close();
})();
