const r = await page.evaluate(async () => {
  const out = [];
  for (const scale of [1, 0.95, 0.9, 0.86, 0.82]) {
    for (const [w, h] of [[1440, 900], [1024, 768], [820, 1180], [390, 844]]) {
      const f = document.createElement('iframe');
      f.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;border:0`;
      f.src = 'http://127.0.0.1:4322/';
      document.body.appendChild(f);
      await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
      await new Promise(r => setTimeout(r, 350));
      const doc = f.contentDocument;
      doc.documentElement.style.setProperty('--ly-scale', String(scale));
      const h1 = doc.querySelector('h1#hero-h');
      h1.textContent = 'Grupos de oración en Venezuela';
      const cs = getComputedStyle(h1);
      const lh = parseFloat(cs.lineHeight);
      const lines = Math.round(h1.getBoundingClientRect().height / lh);
      const hero = doc.querySelector('.hero--photo');
      const hr = hero.getBoundingClientRect();
      // el elemento más bajo del hero
      let lowest = 0, lowestTag = '';
      hero.querySelectorAll('h1, p, .btn, .hero__kicker').forEach(el => {
        const r2 = el.getBoundingClientRect();
        if (r2.bottom > lowest) { lowest = r2.bottom; lowestTag = (el.textContent||'').trim().slice(0,22); }
      });
      out.push({ scale, w, h, fs: cs.fontSize, lines, heroH: Math.round(hr.height), lowest: Math.round(lowest), lowestTag, fits: lowest <= h - 4 });
      f.remove();
    }
  }
  return out;
});
return JSON.stringify(r, null, 2);
