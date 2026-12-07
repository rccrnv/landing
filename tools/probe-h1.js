const r = await page.evaluate(async () => {
  const cands = [
    "Grupos de oración en Venezuela",
    "Grupos de oración en el país",
    "Una red de grupos de oración",
    "La red carismática de Venezuela",
    "Red de grupos de oración",
  ];
  const out = [];
  for (const [w, h] of [[1440, 900], [1024, 768], [390, 844]]) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;border:0`;
    f.src = 'http://127.0.0.1:4322/';
    document.body.appendChild(f);
    await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
    await new Promise(r => setTimeout(r, 400));
    const doc = f.contentDocument;
    const box = doc.querySelector('.hero--photo .hero__text');
    for (const c of cands) {
      const h1 = doc.querySelector('h1#hero-h');
      h1.textContent = c;
      const cs = getComputedStyle(h1);
      const lh = parseFloat(cs.lineHeight);
      const lines = Math.round(h1.getBoundingClientRect().height / lh);
      const cw = doc.querySelector('.hero--photo .hero__text').clientWidth - 96;
      out.push({ w, h, c, chars: c.length, lines, fs: cs.fontSize, contentW: Math.round(cw), maxChars: Math.round(cw / (parseFloat(cs.fontSize) * 0.55)) });
    }
    f.remove();
  }
  return out;
});
return JSON.stringify(r, null, 2);
