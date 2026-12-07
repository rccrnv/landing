/**
 * Arnés de verificación de layout.
 *
 * El sandbox de macOS no deja lanzar Chrome/Chromium headless (bloquea el
 * registro de mach ports), así que los scripts de la skill no corren aquí.
 * Este arnés hace lo mismo con el navegador integrado: carga la página dentro
 * de un <iframe> del tamaño exacto de cada medida de juicio y mide sobre el
 * DOM real.
 *
 * Un iframe es un viewport propio: las media queries y las unidades svh
 * responden a su tamaño, igual que en una ventana.
 *
 * Se ejecuta desde el navegador con run_script.
 */
window.__checkRcc = async function (url, sizes) {
  const findings = [];
  const shots = [];

  for (const [w, h] of sizes) {
    const iframe = document.createElement("iframe");
    iframe.style.cssText = `position:fixed;left:-99999px;top:0;width:${w}px;height:${h}px;border:0`;
    iframe.src = url;
    document.body.appendChild(iframe);

    await new Promise((res, rej) => {
      iframe.onload = res;
      setTimeout(() => rej(new Error("timeout cargando " + url)), 15000);
    });
    // los scripts del kit (momentos, motion) asientan un poco después
    await new Promise((r) => setTimeout(r, 900));

    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;
    const F = (id, msg) => findings.push({ w, h, id, msg });
    // el ancho útil descuenta la barra de desplazamiento
    const cw = doc.documentElement.clientWidth || w;

    // ── 1. overflow horizontal ────────────────────────────────────────
    if (doc.documentElement.scrollWidth > cw + 1) {
      F("overflow-x", `scrollWidth ${doc.documentElement.scrollWidth} > ${cw}`);
    }

    // ── 2. bordes iguales (house rule 4) ──────────────────────────────
    const wrap = doc.querySelector("main .wrap");
    if (wrap) {
      const wr = wrap.getBoundingClientRect();
      const left = Math.round(wr.left);
      const right = Math.round(cw - wr.right);
      if (Math.abs(left - right) > 1) {
        F("edge-left/right", `wrap izq ${left} vs der ${right}`);
      }
    }

    // ── 3. una sección por pantalla (house rule 3) ─────────────────────
    const sections = [...doc.querySelectorAll("main > section, main > .section")];
    sections.forEach((s, i) => {
      const r = s.getBoundingClientRect();
      const ratio = r.height / h;
      const id = s.id || `section-${i}`;
      /* La banda del alto depende de lo que el kit fija: a 1280 px de ancho o
         más la sección está clavada a una pantalla exacta, así que no puede
         medir más que una pantalla; por debajo la sección crece (para que el
         contenido que no cabe no se monte sobre la de abajo) y tiene que poder
         llegar a dos pantallas. */
      const banda = w >= 1280 ? 1.05 : 2.05;
      if (ratio < 0.95 || ratio > banda) {
        F("section-height", `${id}: ${r.height.toFixed(0)}px = ${ratio.toFixed(2)} pantallas`);
      }
      // el h2 primero: el primer hijo con texto debe ser el encabezado
      const heads = s.querySelectorAll(":scope > .wrap > h2, :scope > .wrap > .section-head > h2");
      if (heads.length > 1) F("one-heading", `${id}: ${heads.length} h2`);
      // nada cabe dentro de la sección por arriba de su borde
      s.querySelectorAll("h1, h2, h3, p, li, img").forEach((el) => {
        const er = el.getBoundingClientRect();
        if (er.height > 0 && (er.bottom > r.bottom + 2 || er.top < r.top - 2)) {
          F("collide", `${id}: "${(el.textContent || "").trim().slice(0, 28)}" sale de la sección`);
        }
      });
    });

    // ── 3b. el contenido cabe dentro de la caja de su sección ─────────
    /* El alto de la sección no dice si su contenido cabe: una caja clavada a
       una pantalla puede esconder un texto que se sale por debajo. La caja es
       el clientHeight de la sección menos su padding de arriba y de abajo; el
       contenido es el scrollHeight de su .wrap interior (con su aire). Si el
       contenido es más alto que la caja, el texto se sale de su caja. */
    const conCaja = [...doc.querySelectorAll("main > section, main > .section, footer.closing")];
    conCaja.forEach((s, i) => {
      const wrap = s.querySelector(":scope > .wrap");
      if (!wrap) return;
      const cs = getComputedStyle(s);
      const caja = s.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const contenido = wrap.scrollHeight;
      // un píxel de margen: clientHeight y scrollHeight son enteros y la caja
      // puede salir fraccionada (--padb, --bar); eso no es un desborde real.
      if (contenido > caja + 1) {
        const id = s.id || s.classList[0] || `section-${i}`;
        F("section-overflow", `${id}: contenido ${contenido}px > caja ${caja.toFixed(0)}px`);
      }
    });

    // ── 4. el hero ocupa solo la primera pantalla ─────────────────────
    const hero = doc.querySelector("main > .hero, main > .section--hero");
    if (hero) {
      const hr = hero.getBoundingClientRect();
      if (Math.abs(hr.height - h) > 2) {
        F("hero-fill", `hero ${hr.height.toFixed(0)}px vs pantalla ${h}px`);
      }
      const next = hero.nextElementSibling;
      if (next) {
        const nr = next.getBoundingClientRect();
        if (nr.top < h - 2) {
          F("hero-fold", `la sección siguiente asoma en y=${nr.top.toFixed(0)}`);
        }
      }
      // el h1 del hero: 3 líneas como máximo, dentro de la pantalla
      const h1 = hero.querySelector("h1");
      if (h1) {
        const lh = parseFloat(getComputedStyle(h1).lineHeight);
        // líneas reales: se agrupan los rects del texto por línea base. Medir
        // la altura de la caja contaría el padding del h1 como una línea más.
        const rng = doc.createRange();
        rng.selectNodeContents(h1);
        const tops = [];
        for (const r of rng.getClientRects()) {
          if (!tops.some((t) => Math.abs(t - r.top) < Math.max(4, lh * 0.4))) {
            tops.push(r.top);
          }
        }
        const lines = tops.length;
        if (lines > 3) F("hero-lines", `h1 en ${lines} líneas`);
        const h1r = h1.getBoundingClientRect();
        if (h1r.bottom > h - 24) {
          F("fold-cut", `el h1 termina en y=${h1r.bottom.toFixed(0)}, la pantalla acaba en ${h}`);
        }
      }
      // los botones del hero dentro de la pantalla
      hero.querySelectorAll(".btn-row .btn").forEach((b) => {
        const br = b.getBoundingClientRect();
        if (br.bottom > h - 4) F("fold-action", `botón "${b.textContent.trim()}" corta en y=${br.bottom.toFixed(0)}`);
      });
    }

    // ── 5. pie de foto o descripción bajo una imagen (house rule 1) ──
    doc.querySelectorAll("figure, .frame, picture").forEach((f) => {
      const n = f.nextElementSibling;
      if (!n) return;
      const t = (n.textContent || "").trim();
      const isCaption = n.matches("figcaption, .caption, figcaption");
      if (isCaption && t) F("visual-caption", `pie de foto: "${t.slice(0, 40)}"`);
    });

    // ── 6. contraste del texto ────────────────────────────────────────
    const lum = (c) => {
      const m = c.match(/\d+(\.\d+)?/g);
      if (!m) return null;
      const [r, g, b] = m.map(Number);
      const f = (v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const bgOf = (el) => {
      let e = el;
      while (e && e !== doc.documentElement) {
        const bg = getComputedStyle(e).backgroundColor;
        if (bg && !/rgba\(0, 0, 0, 0\)|transparent/.test(bg)) return bg;
        e = e.parentElement;
      }
      return "rgb(255, 255, 255)";
    };
    const checked = new Set();
    doc.querySelectorAll("p, h1, h2, h3, li, span, a, label").forEach((el) => {
      if (!el.textContent.trim()) return;
      if (el.children.length) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.display === "none") return;
      const size = parseFloat(cs.fontSize);
      const bold = parseInt(cs.fontWeight, 10) >= 700;
      const large = size >= 24 || (size >= 18.66 && bold);
      const need = large ? 3 : 4.5;
      const l1 = lum(cs.color);
      const l2 = lum(bgOf(el));
      if (l1 === null || l2 === null) return;
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const key = `${el.tagName}.${el.className}|${cs.fontSize}|${cs.color}`;
      if (checked.has(key)) return;
      checked.add(key);
      if (ratio < need) {
        F("text-contrast", `"${el.textContent.trim().slice(0, 30)}" ${ratio.toFixed(2)}:1 (necesita ${need})`);
      }
    });

    // ── 7. nada fijo salvo el header ───────────────────────────────────
    doc.querySelectorAll("body *").forEach((el) => {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed") return;
      if (el.closest("header.nav") || el.closest(".nav__menu")) return;
      if (el.matches(".actionbar")) return;
      F("sticky", `fijo fuera del header: ${el.tagName.toLowerCase()}.${el.className}`);
    });

    // ── 8. tamaño de toque (44px), solo donde aplica: móvil ──────────
    if (w < 640) {
      doc.querySelectorAll("a.btn, button, .nav__link").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.height > 0 && r.height < 43) {
          F("tap-size", `"${(el.textContent || "").trim().slice(0, 20)}" mide ${r.height.toFixed(0)}px`);
        }
      });
    }

    // ── 9. momentos: uno por página ───────────────────────────────────
    const moments = doc.querySelectorAll("[data-moment]");
    if (moments.length > 2) F("moment-none", `${moments.length} momentos en la página`);

    // ── 10. palabras en mayúsculas trackeadas ─────────────────────────
    doc.querySelectorAll(".t-label, .eyebrow").forEach((el) => {
      const t = (el.textContent || "").trim();
      if (t && t === t.toUpperCase() && /[A-ZÁÉÍÓÚÑ]{3,}/.test(t)) {
        F("caps-label", `etiqueta en mayúsculas: "${t.slice(0, 30)}"`);
      }
    });

    shots.push({ w, h });
    iframe.remove();
  }

  return { findings, shots };
};
