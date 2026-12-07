/**
 * Sonda de desbordes por sección.
 *
 * Para cada sección del main mide la caja de la sección y la caja de su
 * contenido, y lista los elementos que se salen. Sirve para ver qué se
 * desborda cuando una sección tiene la altura fija de una pantalla y su
 * contenido es más alto.
 */
const r = await page.evaluate(async () => {
  const W = 1440;
  const H = 900;
  const iframe = document.createElement("iframe");
  iframe.style.cssText = `position:fixed;left:-99999px;top:0;width:${W}px;height:${H}px;border:0`;
  iframe.src = "http://127.0.0.1:4322/";
  document.body.appendChild(iframe);
  await new Promise((res) => {
    iframe.onload = res;
    setTimeout(res, 15000);
  });
  await new Promise((r) => setTimeout(r, 1500));

  const doc = iframe.contentDocument;
  const out = [];
  for (const s of doc.querySelectorAll("main > section")) {
    const r = s.getBoundingClientRect();
    const cs = getComputedStyle(s);
    const over = [];
    for (const el of s.querySelectorAll("h1,h2,h3,h4,p,li,img,a,dl,button")) {
      const er = el.getBoundingClientRect();
      if (er.height > 0 && (er.bottom > r.bottom + 2 || er.top < r.top - 2)) {
        over.push({
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString().slice(0, 40),
          txt: (el.textContent || "").trim().slice(0, 34),
          bottom: Math.round(er.bottom - r.bottom),
          top: Math.round(er.top - r.top),
        });
      }
    }
    out.push({
      id: s.id || "(sin id)",
      cls: s.className,
      height: Math.round(r.height),
      screens: Number((r.height / H).toFixed(2)),
      minHeight: cs.minHeight,
      overflowCount: over.length,
      overflow: over.slice(0, 6),
    });
  }
  return {
    pageHeight: doc.documentElement.scrollHeight,
    sections: out,
  };
});
return JSON.stringify(r, null, 2);
