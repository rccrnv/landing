/**
 * Sonda del titular del hero.
 *
 * Carga la página en un iframe del ancho pedido y devuelve:
 *  - el tamaño real de fuente, el interletraje y la caja de texto;
 *  - las líneas que realmente se dibujan (Range.getClientRects);
 *  - el ancho de cada palabra medido con canvas y la fuente real;
 *  - cuántas líneas daría cada tamaño candidato con corte greedy.
 *
 * Sirve para elegir el tamaño del titular con números, no a ojo.
 */
const r = await page.evaluate(async () => {
  const W = 390;
  const H = 844;
  const iframe = document.createElement("iframe");
  iframe.style.cssText = `position:fixed;left:-99999px;top:0;width:${W}px;height:${H}px;border:0`;
  iframe.src = "http://127.0.0.1:4322/";
  document.body.appendChild(iframe);
  await new Promise((res) => {
    iframe.onload = res;
    setTimeout(res, 15000);
  });
  await new Promise((r) => setTimeout(r, 900));

  const doc = iframe.contentDocument;
  const h1 = doc.querySelector("main .hero h1");
  const cs = getComputedStyle(h1);
  const rect = h1.getBoundingClientRect();

  // las líneas realmente dibujadas
  const rng = doc.createRange();
  rng.selectNodeContents(h1);
  const raw = [...rng.getClientRects()].map((r) => ({
    top: Math.round(r.top),
    bottom: Math.round(r.bottom),
    left: Math.round(r.left),
    right: Math.round(r.right),
    w: Math.round(r.width),
  }));
  const lines = [];
  for (const lr of raw) {
    const last = lines[lines.length - 1];
    if (!last || Math.abs(last.top - lr.top) > 2) lines.push({ ...lr });
    else last.right = Math.max(last.right, lr.right);
  }

  // el ancho de cada palabra con la fuente real
  await doc.fonts.ready;
  const canvas = doc.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const fontSize = parseFloat(cs.fontSize);
  const spacing = parseFloat(cs.letterSpacing) || 0;
  const setFont = (size) => {
    ctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
  };
  setFont(fontSize);
  const measure = (s) => ctx.measureText(s).width + spacing * Math.max(0, s.length - 1);

  const text = h1.textContent.replace(/\s+/g, " ").trim();
  const words = text.split(" ");

  // cuántas líneas daría cada tamaño con corte greedy
  const greedy = (size) => {
    setFont(size);
    const mw = (s) => ctx.measureText(s).width + spacing * Math.max(0, s.length - 1);
    let n = 1;
    let cur = "";
    for (const w of words) {
      const next = cur ? cur + " " + w : w;
      if (mw(next) > rect.width && cur) {
        n++;
        cur = w;
      } else cur = next;
    }
    return n;
  };
  const candidates = [];
  for (let s = 26; s <= 56; s += 2) candidates.push({ size: s, lines: greedy(s) });

  return {
    viewport: [W, H],
    fontSize,
    letterSpacing: spacing,
    lineHeight: cs.lineHeight,
    boxWidth: Math.round(rect.width),
    wrapWidth: Math.round(
      doc.querySelector("main .hero .wrap").getBoundingClientRect().width
    ),
    linesDrawn: lines.length,
    lineRects: lines,
    text,
    wordWidths: words.map((w) => ({ w, px: Math.round(measure(w)) })),
    candidates,
  };
});
return JSON.stringify(r, null, 2);
