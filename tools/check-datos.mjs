/**
 * Comprobación del contenido contra el dossier.
 *
 * El arnés (public/tools/layout-harness.js) mide la maquetación; esto mide los datos.
 * Falla si un recuento no cuadra, si el lema no es el del ciclo, si aparece
 * un color fuera de la capa de marca o si aparece una afirmación que el
 * dossier marca como no verificada (§10).
 *
 *   node tools/check-datos.mjs
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { datos, servicios, zonas, areas, estructura } from "../src/data/red.ts";
import { lema } from "../src/data/lema.ts";
import { orientaciones, recursos, canales, correo } from "../src/data/publicacion.ts";

const fallos = [];
const ok = (cond, msg) => {
  if (!cond) fallos.push(msg);
};

/* ── 1. Los hechos del hero: los tres verificados ───────────────────────── */
ok(datos.length === 3, `datos: hay ${datos.length}, deben ser 3`);
ok(datos[0]?.valor === "5", "datos[0] debe ser el número de zonas (5)");
ok(datos[1]?.valor === "8", "datos[1] debe ser el número de áreas de servicio (8)");
ok(datos[2]?.valor === "1973", "datos[2] debe ser el año de llegada a Venezuela (1973)");

/* ── 2. Las zonas: cinco, sin ciudades ──────────────────────────────────── */
ok(zonas.length === 5, `zonas: hay ${zonas.length}, deben ser 5`);
ok(
  zonas.every((z) => !/ciudad|sede|punto de referencia/i.test(z.titulo)),
  "zonas: ninguna lleva ciudad (las sedes alternan según la actividad)"
);

/* ── 3. Las áreas: ocho, con su nombre propio ─────────────────────────────── */
/* La lista oficial, tal como la confirmó la organización el 7/12/26. Se fija
   entera (nombres y orden) para que no vuelva a colarse ni una actividad de la
   agenda 2025 —«Sanación y Liberación», «Diakonía», «Koinonia», «Parresía»,
   «M.C.S.»— como si fuera un área. */
const AREAS_OFICIALES = [
  "Juvenil",
  "Infantil",
  "Medios de Comunicación",
  "Misión Biblia y Catequesis",
  "Familia",
  "Comunidades",
  "Social",
  "Vocacional",
];
ok(areas.length === 8, `areas: hay ${areas.length}, deben ser 8`);
ok(
  areas.map((a) => a.titulo).join(" | ") === AREAS_OFICIALES.join(" | "),
  `areas: la lista no es la oficial: ${areas.map((a) => a.titulo).join(" · ")}`
);

/* ── 4. La cadena: seis niveles numerados 01..06 ─────────────────────────── */
ok(estructura.length === 6, `estructura: hay ${estructura.length}, deben ser 6 niveles`);
ok(
  estructura.every((e, i) => e.n === String(i + 1).padStart(2, "0")),
  "estructura: la numeración debe ser 01, 02, 03, 04, 05, 06"
);

/* ── 5. Servicios, orientaciones y recursos ──────────────────────────────── */
ok(servicios.length === 4, `servicios: hay ${servicios.length}, deben ser 4`);
ok(orientaciones.length === 5, `orientaciones: hay ${orientaciones.length}, deben ser 5`);
ok(recursos.length === 4, `recursos: hay ${recursos.length}, deben ser 4`);

/* ── 6. Los canales: tres, todos con https ───────────────────────────────── */
ok(canales.length === 3, `canales: hay ${canales.length}, deben ser 3 (Facebook, Instagram, YouTube)`);
ok(
  canales.every((c) => c.url.startsWith("https://")),
  "canales: todas las direcciones empiezan por https://"
);
/* Los correos oficiales: los dos del Área de Medios de Comunicación (7/12/26). */
ok(
  correo.principal === "medios@rccrnv.com" &&
    correo.alterno === "rccmediosnacional@gmail.com",
  "correo: no son los correos oficiales de la organización (7/12/26)"
);

/* ── 7. El lema: el del ciclo, y solo ese ────────────────────────────────── */
ok(
  lema.texto === "«Glorifica al Señor Jerusalén, a tu Dios alaba, oh Sión»",
  "lema: el texto del lema no es el aprobado"
);
ok(lema.cita === "(Sal 147,12)", "lema: la cita debe ser (Sal 147,12)");
ok(!/barca|redes para pescar/i.test(lema.texto), "lema: no puede ser el lema del ciclo anterior");

/* ── 8. El código: sin color fuera de la marca y sin lo no verificado ────── */
const raiz = join(import.meta.dirname, "..");
const recorrer = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    if (n === "node_modules" || n === "dist" || n === ".git") return [];
    return statSync(p).isDirectory() ? recorrer(p) : [p];
  });
/* El alcance del escaneo: src/ es nuestro código y public/brand/ es la capa de
   marca propia; las dos se vigilan, salvo marca.css, que es donde viven los hex
   por diseño. public/assets/ es el kit de diseño de terceros: no es código
   nuestro y queda fuera. */
const fuentes = [
  ...recorrer(join(raiz, "src")),
  ...recorrer(join(raiz, "public", "brand")),
].filter((p) => [".astro", ".ts", ".css"].includes(extname(p)));
const marca = join(raiz, "public", "brand", "marca.css");
for (const f of fuentes) {
  /* El meta theme-color es la única excepción: lleva el blanco de la marca
     escrito, porque un atributo HTML no puede leer un token de CSS. */
  const txt = readFileSync(f, "utf8").replace(/<meta name="theme-color"[^>]*>/g, "");
  if (f === marca) continue;
  const hexes = txt.match(/#[0-9a-fA-F]{3,8}\b/g) || [];
  ok(
    hexes.length === 0,
    `${f.replace(raiz + "/", "")}: color fuera de la capa de marca: ${hexes.join(", ")}`
  );
  ok(!/24 estados/i.test(txt), `${f.replace(raiz + "/", "")}: «24 estados» no está verificado`);
  ok(
    !/etiqueta:\s*["'][^"']*Estado/i.test(txt),
    `${f.replace(raiz + "/", "")}: ninguna cifra puede etiquetarse por estados`
  );
  ok(!/Región Bolivariana/i.test(txt), `${f.replace(raiz + "/", "")}: «Región Bolivariana» no es una zona nacional`);
  ok(!/Zona Sur/i.test(txt), `${f.replace(raiz + "/", "")}: «Zona Sur» no está verificada como sexta zona`);
  ok(!/Tierra de Gracia/i.test(txt), `${f.replace(raiz + "/", "")}: «Tierra de Gracia» no es un lema de la RCCRNV`);
  ok(!/\b0?4\d{2}[-\s]?\d{3}[-\s]?\d{4}\b/.test(txt), `${f.replace(raiz + "/", "")}: hay un teléfono en formato real`);
  /* El correo que el Facebook de la red publica como contacto no es de la
     organización (7/12/26): los únicos oficiales son los dos de medios. */
  ok(
    !/rcc\.envenezuela@gmail\.com/.test(txt),
    `${f.replace(raiz + "/", "")}: ese correo no es de la organización`
  );
  /* Criterio: «red», «barca» y «mar adentro» son vocabulario propio de la
     organización (dossier §3.8) y pueden aparecer; lo que no puede aparecer es la
     frase del lema del ciclo anterior, «Lleva la barca mar adentro y echen las redes
     para pescar (Lc 5,4b)». Por eso el patrón busca las frases y la cita, no la
     palabra suelta. */
  ok(
    !/redes para pescar|barca mar adentro|lc\s*5,?\s*4b?/i.test(txt),
    `${f.replace(raiz + "/", "")}: el lema del ciclo anterior (Lc 5,4b) no puede aparecer`
  );
}

/* ── Resultado ───────────────────────────────────────────────────────────── */
if (fallos.length) {
  console.error(`check-datos: ${fallos.length} fallo(s)`);
  for (const f of fallos) console.error(`  - ${f}`);
  process.exit(1);
}
console.log("check-datos: todo cuadra");
