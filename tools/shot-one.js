const name = await page.evaluate(async (args) => {
  const { w, h, sec, mode } = args;
  document.querySelectorAll('iframe').forEach(f => f.remove());
  const scale = Math.min(1, 1256 / w, 700 / h);
  const f = document.createElement('iframe');
  f.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px;border:0;transform:scale(${scale});transform-origin:0 0;z-index:99999`;
  f.src = 'http://127.0.0.1:4322/';
  document.body.appendChild(f);
  await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
  await new Promise(r => setTimeout(r, 1200));
  const doc = f.contentDocument;
  // quitar la barra de herramientas de Astro del dev server
  const tb = doc.querySelector('astro-dev-toolbar');
  if (tb) tb.remove();
  if (mode === 'end') {
    f.contentWindow.scrollTo(0, doc.documentElement.scrollHeight);
  } else {
    const el = doc.querySelector('#' + sec);
    const top = el.getBoundingClientRect().top + f.contentWindow.scrollY;
    f.contentWindow.scrollTo(0, Math.max(0, top));
  }
  await new Promise(r => setTimeout(r, 500));
  return 'ok';
}, { w: 1440, h: 900, sec: 'servicios', mode: 'section' });
return name;
