/**
 * Desglose de alturas de una sección, para ver quién se pasa de pantalla.
 * Mide el árbol section > wrap > hijos, con los hijos de cada nodo.
 */
const r = await page.evaluate(async () => {
  const out = [];
  for (const [w, h] of [[1440, 900], [1024, 768], [768, 1024], [390, 844]]) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;border:0`;
    f.src = 'http://127.0.0.1:4322/';
    document.body.appendChild(f);
    await new Promise((r) => { f.onload = r; setTimeout(r, 12000); });
    await new Promise((r) => setTimeout(r, 500));
    const doc = f.contentDocument;
    const sec = doc.querySelector('#areas');
    const cs = getComputedStyle(sec);
    const wrap = sec.querySelector('.wrap');
    const rows = [...wrap.children].map((c) => {
      const rc = c.getBoundingClientRect();
      const kids = [...c.children].map((k) => {
        const kr = k.getBoundingClientRect();
        return { tag: k.tagName.toLowerCase() + '.' + (k.className || ''), h: Math.round(kr.height) };
      });
      return { tag: c.tagName.toLowerCase() + '.' + (c.className || ''), h: Math.round(rc.height), kids };
    });
    out.push({
      w, h,
      sectionH: Math.round(sec.getBoundingClientRect().height),
      screens: +(sec.getBoundingClientRect().height / h).toFixed(2),
      padding: cs.paddingTop + ' / ' + cs.paddingBottom,
      minH: cs.minHeight,
      wrapH: Math.round(wrap.getBoundingClientRect().height),
      wrapDisplay: getComputedStyle(wrap).display,
      rows,
    });
    f.remove();
  }
  return out;
});
return JSON.stringify(r, null, 2);
