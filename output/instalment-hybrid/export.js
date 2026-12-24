const { chromium } = require('playwright');
(async () => {
  const dir = process.argv[2];
  const args = process.argv.slice(3); const all = ['static','neo','balak','soulneo','soul','stova'];
  const slugs = args.length ? args : [...all,'cover','plans'];
  const b = await chromium.launch();
  for (const [f,w,h] of [['45',1080,1350],['1610',1600,1000]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    for (const s of slugs) {
      const isPage = s==='cover'||s==='plans';
      await p.goto(`file://${dir}/card.html?${isPage?'t='+s:'p='+s}&f=${f}`, { waitUntil:'networkidle' });
      await p.evaluate(() => document.fonts.ready);
      const o = await p.evaluate(() => { const c=document.querySelector('.card'); const last=[...document.querySelectorAll('.tier,.ladder,.sub')].pop(); const note=document.querySelector('.note'); return {cardH:c.scrollHeight, lastBottom:last?last.getBoundingClientRect().bottom:null, noteTop:note?note.getBoundingClientRect().top:null, over:[...document.querySelectorAll('.row')].filter(r=>r.scrollWidth>r.clientWidth+1).length}; });
      console.log(s, f, JSON.stringify(o));
      await p.screenshot({ path:`${dir}/export/${s}-${f==='45'?'4x5':'16x10'}.png` });
    }
  }
  await b.close();
})();
