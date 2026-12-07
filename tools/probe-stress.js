const r = await page.evaluate(async () => {
  const out = [];
  for (const [w, h] of [[1440, 900], [390, 844]]) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;border:0`;
    f.src = 'http://127.0.0.1:4322/';
    document.body.appendChild(f);
    await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
    await new Promise(r => setTimeout(r, 400));
    const doc = f.contentDocument;
    const h1 = doc.querySelector('main > section h1');
    // el mismo stress del checker: se rellena con palabras del lead hasta 32 caracteres
    const lead = doc.querySelector('.hero__lead').textContent;
    const words = lead.replace(/[^\p{L}\s]/gu, ' ').split(/\s+/).filter(x => x.length > 2).map(x => x.toLowerCase());
    let txt = h1.textContent.replace(/\s+/g, ' ').trim();
    let i = 0;
    while (txt.length < 32 && i < 80) {
      const wd = words[i % words.length];
      const room = 32 - txt.length - 1;
      if (room < 2) break;
      txt = txt.replace(/\s*$/, '') + ' ' + wd.slice(0, room);
      i++;
    }
    h1.textContent = txt;
    await new Promise(r => setTimeout(r, 150));
    const cs = getComputedStyle(h1);
    const lh = parseFloat(cs.lineHeight);
    const lines = Math.round(h1.getBoundingClientRect().height / lh);
    const hero = doc.querySelector('.hero--photo');
    let lowest = 0;
    hero.querySelectorAll('h1, p, .btn').forEach(el => { const b = el.getBoundingClientRect().bottom; if (b > lowest) lowest = b; });
    out.push({ w, h, stressedH1: txt, chars: txt.length, lines, allowed: w >= 1400 ? 3 : (w <= 420 ? 3 : null), lowest: Math.round(lowest), screen: h, fits: lowest <= h - 4 });
    f.remove();
  }
  return out;
});
return JSON.stringify(r, null, 2);
