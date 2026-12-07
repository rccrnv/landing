const out = await page.evaluate(async () => {
  const shots = [];
  for (const [w, h, name] of [[1440, 900, '1440'], [390, 844, '390']]) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;z-index:99999`;
    f.src = 'http://127.0.0.1:4322/';
    document.body.appendChild(f);
    await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
    await new Promise(r => setTimeout(r, 1200));
    const doc = f.contentDocument;
    const secs = [...doc.querySelectorAll('main > section')];
    for (let i = 0; i < secs.length; i++) {
      const r2 = secs[i].getBoundingClientRect();
      const top = r2.top + f.contentWindow.scrollY;
      f.contentWindow.scrollTo(0, Math.max(0, top));
      await new Promise(r => setTimeout(r, 450));
      const id = secs[i].id || 'sec' + i;
      shots.push({ name: `orden-${name}-${i}-${id}`, w, h });
    }
    f.contentWindow.scrollTo(0, doc.documentElement.scrollHeight);
    await new Promise(r => setTimeout(r, 500));
    shots.push({ name: `orden-${name}-final`, w, h });
    window.__shootKeep = f;
  }
  return shots;
});
return JSON.stringify(out, null, 2);
