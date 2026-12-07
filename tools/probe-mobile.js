const r = await page.evaluate(async () => {
  const out = [];
  const leads = [
    'Una red de grupos de oración en cinco zonas del país, con cuatro servicios nacionales y una guía de servicio común.',
    'La Renovación Carismática Católica en Venezuela: una red de grupos de oración en cinco zonas.',
    'Una red de grupos de oración en cinco zonas de Venezuela, con sus cuatro servicios nacionales y una guía de servicio común.',
  ];
  for (const scale of [1, 0.86]) {
    for (const lead of leads) {
      const f = document.createElement('iframe');
      f.style.cssText = 'position:fixed;left:-99999px;top:0;width:390px;height:844px;border:0';
      f.src = 'http://127.0.0.1:4322/';
      document.body.appendChild(f);
      await new Promise(r => { f.onload = r; setTimeout(r, 12000); });
      await new Promise(r => setTimeout(r, 350));
      const doc = f.contentDocument;
      doc.documentElement.style.setProperty('--ly-scale', String(scale));
      doc.querySelector('h1#hero-h').textContent = 'Grupos de oración en Venezuela';
      doc.querySelector('.hero__lead').textContent = lead;
      await new Promise(r => setTimeout(r, 120));
      const kids = [...doc.querySelectorAll('.hero--photo .hero__text > *')].map(el => {
        const r2 = el.getBoundingClientRect();
        return { t: (el.textContent||'').trim().slice(0,18), top: Math.round(r2.top), bottom: Math.round(r2.bottom), h: Math.round(r2.height) };
      });
      const hero = doc.querySelector('.hero--photo');
      const last = kids[kids.length-1];
      out.push({ scale, leadLen: lead.length, heroH: Math.round(hero.getBoundingClientRect().height), lastBottom: last.bottom, fits: last.bottom <= 820, kids });
      f.remove();
    }
  }
  return out;
});
return JSON.stringify(r, null, 2);
