const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2];
  const slugs = process.argv.slice(3).length ? process.argv.slice(3) : ['static','neo','balak','soulneo','soul','stova'];
  const b = await chromium.launch();
  for (const [f,w,h] of [['45',1080,1350],['1610',1600,1000]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    for (const s of slugs) {
      await p.goto(`file://${dir}/card.html?p=${s}&f=${f}`, { waitUntil:'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      const o = await p.evaluate(() => { const c=document.querySelector('.card'); const body=document.querySelector('.body'); const note=document.querySelector('.note'); const lad=document.querySelector('.ladder'); return {cardH:c.scrollHeight, ladderBottom:lad.getBoundingClientRect().bottom, noteTop:note.getBoundingClientRect().top, over:[...document.querySelectorAll('.row')].filter(r=>r.scrollWidth>r.clientWidth+1).length}; });
      console.log(s, f, JSON.stringify(o));
      await p.screenshot({ path:`${dir}/export/${s}-${f==='45'?'4x5':'16x10'}.png` });
    }
  }
  await b.close();
})();
