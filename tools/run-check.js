const r = await page.evaluate(async () => {
  const src = await (await fetch('/tools/layout-harness.js')).text();
  (0, eval)(src);
  return await window.__checkRcc('http://127.0.0.1:4322/', [[1440, 900], [1024, 768], [768, 1024], [390, 844]]);
});
return JSON.stringify(r, null, 2);
