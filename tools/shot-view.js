/**
 * Captura de una medida concreta para revisarla a ojo.
 *
 * Deja un iframe visible del tamaño pedido (escalado para que quepa en el
 * panel del navegador) y lo deja en la sección indicada. La captura se toma
 * después con la acción de screenshot del navegador.
 *
 * El tamaño se toma de window.__shot, que se fija con un run_script previo:
 *   await page.evaluate(() => { window.__shot = { w: 1440, h: 900, sec: "top" }; })
 */
const name = await page.evaluate(async () => {
  const cfg = window.__shot || { w: 1440, h: 900, sec: "top", mode: "section" };
  const { w, h, sec, mode } = cfg;
  document.querySelectorAll("iframe").forEach((f) => f.remove());

  const iw = window.innerWidth;
  const ih = window.innerHeight;
  const scale = Math.min(1, iw / w, ih / h);
  const f = document.createElement("iframe");
  f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;transform:scale(${scale});transform-origin:0 0;z-index:99999`;
  f.src = "http://127.0.0.1:4322/";
  document.body.appendChild(f);
  await new Promise((r) => {
    f.onload = r;
    setTimeout(r, 12000);
  });
  await new Promise((r) => setTimeout(r, 1200));

  const doc = f.contentDocument;
  const tb = doc.querySelector("astro-dev-toolbar");
  if (tb) tb.remove();
  // la barra de desarrollo de Astro se monta después: se quita en bucle
  for (let i = 0; i < 6; i++) {
    await new Promise((r) => setTimeout(r, 400));
    const t = doc.querySelector("astro-dev-toolbar");
    if (t) t.remove();
  }

  if (mode === "end") {
    f.contentWindow.scrollTo(0, doc.documentElement.scrollHeight);
  } else {
    const el = doc.querySelector("#" + sec);
    const top = el.getBoundingClientRect().top + f.contentWindow.scrollY;
    f.contentWindow.scrollTo(0, Math.max(0, top));
  }
  await new Promise((r) => setTimeout(r, 600));

  // página entera: el iframe crece a la altura del documento y se reescala
  if (mode === "full") {
    const full = doc.documentElement.scrollHeight;
    f.style.height = full + "px";
    f.style.transform = `scale(${Math.min(1, iw / w, ih / full)})`;
    f.style.transformOrigin = "0 0";
    await new Promise((r) => setTimeout(r, 400));
    return JSON.stringify({ ...cfg, scale: Number(Math.min(1, iw / w, ih / full).toFixed(3)), panel: [iw, ih], full });
  }

  return JSON.stringify({ ...cfg, scale: Number(scale.toFixed(3)), panel: [iw, ih] });
});
return name;
