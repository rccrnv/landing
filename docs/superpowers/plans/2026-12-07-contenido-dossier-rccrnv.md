# Contenido del dossier en la home — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Llevar a la home de RCCRNV el contenido verificado del dossier (organización, zonas, áreas, canales reales) replacing el copy del sitio viejo, en seis pantallas.

**Architecture:** Los datos salen de tres módulos nuevos en `src/data/` (uno por responsabilidad: la red, el lema, lo que se publica). `src/pages/index.astro` sigue siendo la única página: el hero, los servicios y la guía se quedan; la sección de áreas se convierte en la de zonas; se añade la de organización; y el pie se cierra con los canales reales. Una comprobación de datos (`tools/check-datos.mjs`) ata los datos al dossier y falla si aparece algo no verificado.

**Tech Stack:** Astro 5.18.2 · TypeScript · CSS con el kit de `design-taste-frontend` (`public/assets/`) y la capa de marca (`public/brand/marca.css`) · Node 24 (importa `.ts` directamente) · arnés propio en `tools/`.

> **Corrección del 7/12/26 — las áreas son ocho, no catorce.** La organización
> confirmó la lista oficial de áreas de servicio: Juvenil · Infantil · Medios de
> Comunicación · Misión Biblia y Catequesis · Familia · Comunidades · Social ·
> Vocacional. Lo que este plan contaba como catorce áreas eran los nombres de la
> agenda nacional 2025 del dossier §3.9, que son **actividades y programas**
> («Sanación y Liberación», «Diakonía», «Koinonia», «Parresía», «Escuelas de
> Formación «Pablo»», «M.C.S.»), más un duplicado: «Comunicación» y «Medios de
> Comunicación» son la misma área. Cambia el módulo `areas` de `src/data/red.ts`,
> el «8» del hero, el título de la banda, el guard de `tools/check-datos.mjs` (que
> ahora fija la lista entera, nombres y orden) y las menciones de este plan y del
> spec. Cierra además el punto P2.
>
> **Corrección del 7/12/26 — el correo publicado no era de la organización.** Los
> únicos correos oficiales son los dos del **Área de Medios de Comunicación**:
> `medios@rccrnv.com` y `rccmediosnacional@gmail.com`. El que el Facebook de la
> red publica como contacto no es suyo y no aparece en ninguna parte de la web;
> `tools/check-datos.mjs` falla si vuelve. El botón «Escríbenos» apunta al
> primero y los dos quedan a la vista en una línea bajo el botón. Cierra P7.

## Global Constraints

Copiados literalmente del spec (`docs/superpowers/specs/2026-12-07-contenido-dossier-rccrnv-design.md`):

- **Una sección por pantalla.** Cada `main > section` mide `calc(var(--h,1) * 100svh)`; el hero ocupa la primera y solo la primera.
- **Un solo recurso de bloque en toda la página:** filete de 1 px, número en el acento (`--action`), título, texto. Ninguna caja, ninguna tarjeta, ninguna sombra.
- **90–95 % neutro.** Único acento: `--marca-azul #0003d6`. El tricolor solo dentro del logo oficial. Ningún hex fuera de `public/brand/marca.css`.
- **Montserrat**, servida local desde `public/brand/Montserrat-Variable.ttf`. Pesos 400 y 500. Etiquetas de sección 13 px, peso 500, sentence case. Nunca mayúsculas trackeadas.
- **Sin sombra ni tinte en la interfaz** (`backgrounds.md`: *«Other kinds stay flat»*). La única sombra es la del logo del hero, ya aprobada.
- **El lema es «Glorifica al Señor Jerusalén, a tu Dios alaba, oh Sión» (Sal 147,12)**, y vive en un solo archivo. Lc 5,4b no aparece en ningún sitio.
- **No se afirma nada del §10 del dossier** (lo no verificado): ni cifras de fieles o grupos, ni «Región Bolivariana» como zona, ni «Zona Sur» como sexta zona, ni la directiva nacional completa, ni el significado de RIN o M.C.S.
- **Sin teléfono real**: `04xx-xxxxxxx` no aparece en el código. El correo es el de la organización: los dos del Área de Medios de Comunicación, `medios@rccrnv.com` y `rccmediosnacional@gmail.com` (confirmados el 7/12/26). El correo que el Facebook de la red publica como contacto **no es de la organización** y no aparece en ninguna parte (spec P7).
- **El copy del sitio viejo no se reescribe**: orientaciones y recursos se conservan tal cual.
- **Verificación obligatoria antes de cada commit:** `node tools/check-datos.mjs` en verde, `copy-lint` con 0 FAIL, `astro build` limpio y el arnés con 0 hallazgos en 1440×900, 1024×768, 768×1024 y 390×844. La comprobación de datos está en verde desde el final de la Task 2: por eso las tres frases con «24 estados» se quitan allí y no en las tareas 3 y 6. **Ningún commit deja el build roto:** `src/data/copy.ts` sobrevive hasta la Task 5, que es cuando su sección desaparece.
- **El texto de cuerpo usa `--muted`** (6.22:1 sobre el blanco), igual que los bloques ya en producción (servicios, orientaciones, recursos). El spec pide 7:1 para el texto nuevo: se cumple en etiquetas y titulares (10.58:1 en el acento), pero el secundario queda por debajo y queda anotado como pendiente (spec, P8).

---

## Mapa de archivos

| Archivo | Acción | Responsabilidad |
|---|---|---|
| `tools/check-datos.mjs` | Crear | Comprueba los datos contra el dossier: recuentos, lema, ausencia de hex fuera de la marca y de afirmaciones no verificadas |
| `src/data/red.ts` | Crear | La organización de la red: hechos del hero, servicios, zonas, áreas, cadena de niveles |
| `src/data/lema.ts` | Crear | El lema del ciclo y su cita |
| `src/data/publicacion.ts` | Crear | Lo que la organización publica y por dónde: orientaciones, recursos, canales, correo |
| `src/data/copy.ts` | Borrar (Task 5) | Lo sustituyen los tres módulos anteriores; sobrevive hasta que la sección de áreas se cambia |
| `src/pages/index.astro` | Modificar | Hero con los hechos verificados, sección de organización, sección de zonas, lead y metadatos |
| `src/components/SiteHeader.astro` | Modificar | Las cuatro entradas del nav |
| `src/components/SiteFooter.astro` | Modificar | Cierre con el correo y los canales, columnas del pie, lede |
| `DESIGN.md` | Modificar | Las cuatro reglas nuevas de contenido |
| `~/Dev/Obsidian/August/01 Proyectos/RCCRNV - Sitio web.md` | Modificar | Registro y decisiones del vault |

---

### Task 1: La comprobación de datos

El arnés mide la maquetación; esta comprobación mide el **contenido**. Es lo que impide que un dato no verificado vuelva a colarse en la página.

**Files:**
- Create: `tools/check-datos.mjs`
- Read (para contrastar): `~/Dev/Obsidian/August/03 Recursos/Renovación Carismática Católica en Venezuela - Dossier.md`

**Interfaces:**
- Consumes: (en tareas posteriores) `src/data/red.ts` → `{ datos, servicios, zonas, areas, estructura }`; `src/data/lema.ts` → `{ lema }`; `src/data/publicacion.ts` → `{ orientaciones, recursos, canales, correo }`.
- Produces: un script que sale con código 0 si todo cuadra y con código 1 listando los fallos por stdout. Se ejecuta con `node tools/check-datos.mjs` desde la raíz del proyecto.

- [ ] **Step 1: Escribe el script**

Crea `tools/check-datos.mjs` con este contenido exacto:

```js
/**
 * Comprobación del contenido contra el dossier.
 *
 * El arnés (tools/run-check.js) mide la maquetación; esto mide los datos.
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

/* ── 3. Las áreas: ocho, con su nombre propio ────────────────────────────── */
ok(areas.length === 8, `areas: hay ${areas.length}, deben ser 8`);
ok(
  areas.map((a) => a.titulo).join(" | ") === AREAS_OFICIALES.join(" | "),
  "areas: la lista no es la oficial"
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
```

- [ ] **Step 2: Ejecuta la comprobación y mira que falla**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: FAILURE — el script no encuentra `../src/data/red.ts` (todavía no existe). Los mensajes de Node serán `ERR_MODULE_NOT_FOUND`. Eso es el fallo esperado: la comprobación todavía no tiene datos que mirar.

- [ ] **Step 3: Confirma que el fallo es el esperado y no otro**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs 2>&1 | head -5`
Expected: la primera línea del error menciona `src/data/red.ts` (o `copy.ts`). Si el error fuera de sintaxis del propio script, corrígelo antes de seguir.

- [ ] **Step 4: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add tools/check-datos.mjs
git commit -m "Herramienta: comprobación de los datos contra el dossier"
```

---

### Task 2: Los tres módulos de datos

**Files:**
- Create: `src/data/red.ts`
- Create: `src/data/lema.ts`
- Create: `src/data/publicacion.ts`
- Modify: `src/pages/index.astro` (imports) · `src/layouts/Base.astro` (descripción) · `src/components/SiteFooter.astro` (lede)
- Modify: `src/data/copy.ts` (solo el comentario de la cabecera; el módulo se borra en la Task 5)

**Interfaces:**
- Consumes: nada (es la fuente de los datos).
- Produces:
  - `src/data/red.ts` → `datos: { etiqueta: string; valor: string }[]` (3), `servicios: { n: string; titulo: string; texto: string }[]` (4), `zonas: { n: string; titulo: string }[]` (5), `areas: { titulo: string }[]` (14), `estructura: { n: string; titulo: string; texto: string }[]` (6).
  - `src/data/lema.ts` → `lema: { texto: string; cita: string }`.
  - `src/data/publicacion.ts` → `orientaciones: { n: string; titulo: string; texto: string }[]` (5), `recursos: { titulo: string; tipo: string; texto: string }[]` (4), `canales: { nombre: string; url: string }[]` (3), `correo: string`.

- [ ] **Step 1: Crea `src/data/red.ts`**

```ts
/**
 * La organización de la red: qué es y cómo está montada.
 *
 * Fuente: dossier «Renovación Carismática Católica en Venezuela» (2026-12-07),
 * §3.2 (órganos nacionales), §3.3 (liderazgo), §3.4 (zonas), §3.9 (áreas de
 * servicio) y §3.11 (relación con la jerarquía). La referencia de cada línea
 * está en docs/superpowers/specs/2026-12-07-contenido-dossier-rccrnv-design.md.
 *
 * Regla: aquí no entra nada que el dossier no marque como verificado o que no
 * sea contenido del propio sitio viejo de la organización. El §10 del dossier
 * (lo no verificado) no aparece.
 */

/** Los tres hechos del hero: alcance, áreas y desde cuándo. */
export const datos = [
  { etiqueta: "Zonas", valor: "5" },
  { etiqueta: "Áreas de servicio", valor: "8" },
  { etiqueta: "En Venezuela desde", valor: "1973" },
];

/**
 * Los cuatro servicios nacionales.
 *
 * Verificados en el dossier: el Comité Nacional de Servicio y el Consejo
 * Nacional de Servicio (§3.2, §3.10). «Red de Intercesión Nacional» y
 * «Servicio Nacional de Liberación» vienen del sitio viejo de la organización:
 * se mantienen y quedan marcados como pendientes de confirmación (spec, P4).
 */
export const servicios = [
  {
    n: "01",
    titulo: "Red de Intercesión Nacional",
    texto:
      "Fieles de toda Venezuela que oran continuamente por la Iglesia y por el país, conectados por grupos de oración en cada diócesis.",
  },
  {
    n: "02",
    titulo: "Servicio Nacional de Liberación",
    texto:
      "Acompañamiento espiritual y formación para vivir la libertad y la vida plena en el Espíritu Santo.",
  },
  {
    n: "03",
    titulo: "Consejo Nacional de Servicio",
    texto:
      "Los delegados de cada arquidiócesis y diócesis sostienen la unidad de la red. Se reúne cuatro veces al año.",
  },
  {
    n: "04",
    titulo: "Comité Nacional de Servicio",
    texto:
      "El equipo que coordina los ministerios, las áreas de servicio y la comunicación de la red. Lo preside la Coordinación Nacional.",
  },
];

/**
 * Las cinco zonas de la red (dossier §3.4). Sin ciudades: las sedes
 * documentadas son de misiones y retiros concretos y alternan cada año.
 */
export const zonas = [
  { n: "01", titulo: "Los Andes" },
  { n: "02", titulo: "Occidente" },
  { n: "03", titulo: "Centro" },
  { n: "04", titulo: "Llanos" },
  { n: "05", titulo: "Oriente" },
];

/**
 * Los ocho nombres de área de servicio.
 *
 * Es la lista oficial de la organización (confirmada el 7/12/26). Sustituye a la
 * lectura que se había hecho del dossier §3.9: allí se contó con los nombres de
 * la agenda nacional 2025, que son actividades y programas, no áreas.
 */
export const areas = [
  { titulo: "Juvenil" },
  { titulo: "Infantil" },
  { titulo: "Medios de Comunicación" },
  { titulo: "Misión Biblia y Catequesis" },
  { titulo: "Familia" },
  { titulo: "Comunidades" },
  { titulo: "Social" },
  { titulo: "Vocacional" },
];

/**
 * La cadena de la red, de la base al cima (dossier §3.2, §3.11 y Anexo A).
 * Seis niveles, el mismo bloque numerado que el resto de la página.
 */
export const estructura = [
  {
    n: "01",
    titulo: "Grupo de oración",
    texto:
      "La célula básica: alabar, adorar, leer la Palabra y compartir el testimonio. Puede ser parroquial o en casa.",
  },
  {
    n: "02",
    titulo: "Comité diocesano",
    texto:
      "Su coordinador diocesano y su asesor diocesano, que hace de enlace con el obispo.",
  },
  {
    n: "03",
    titulo: "Zona",
    texto:
      "Cinco zonas, cada una con su coordinador y sus circunscripciones eclesiales.",
  },
  {
    n: "04",
    titulo: "Comité Nacional de Servicio",
    texto:
      "Coordina la red en todo el país. Lo preside la Coordinación Nacional.",
  },
  {
    n: "05",
    titulo: "Consejo Nacional de Servicio",
    texto:
      "Se reúne cuatro veces al año, con el Comité y los asesores.",
  },
  {
    n: "06",
    titulo: "Asesores nacionales",
    texto:
      "Los obispos que guían a la Coordinación Nacional y a la red.",
  },
];
```

- [ ] **Step 2: Crea `src/data/lema.ts`**

```ts
/**
 * El lema del ciclo, vigente desde el ANASER 2026 (Carúpano, noviembre de 2026).
 *
 * Vive aquí y en ningún otro sitio: cuando la organización cambie de lema, se
 * cambia en este archivo y en ningún otro (spec, regla 3 de DESIGN.md).
 */
export const lema = {
  texto: "«Glorifica al Señor Jerusalén, a tu Dios alaba, oh Sión»",
  cita: "(Sal 147,12)",
};
```

- [ ] **Step 3: Crea `src/data/publicacion.ts`**

```ts
/**
 * Lo que la organización publica y por dónde se le encuentra.
 *
 * Las orientaciones y los recursos son contenido del sitio viejo de la propia
 * organización: se conservan tal cual (spec, regla 4 de DESIGN.md). Los canales
 * y el correo salen del dossier §3.7.
 */

/** Las orientaciones pastorales: la guía de servicio de los grupos de oración. */
export const orientaciones = [
  {
    n: "01",
    titulo: "Vida de oración",
    texto:
      "Una práctica personal y comunitaria sostenida, la Lectio Divina, la adoración eucarística y la participación en la vida sacramental.",
  },
  {
    n: "02",
    titulo: "Formación continua",
    texto:
      "Programas de formación espiritual y doctrinal, la Sagrada Escritura, el Magisterio y los dones del Espíritu Santo.",
  },
  {
    n: "03",
    titulo: "Evangelización y misión",
    texto:
      "El compromiso misionero de los miembros y la colaboración con parroquias y diócesis.",
  },
  {
    n: "04",
    titulo: "Servicio a la comunidad",
    texto:
      "Servicio desinteresado dentro y fuera de la comunidad carismática, con ministerios que respondan a las necesidades.",
  },
  {
    n: "05",
    titulo: "Unidad y comunión eclesial",
    texto:
      "Los vínculos con la jerarquía, la unidad con otros movimientos eclesiales y la vida parroquial y diocesana.",
  },
];

/** Lo que la red publica para formar a los grupos y a sus líderes. */
export const recursos = [
  {
    titulo: "Orientaciones pastorales",
    tipo: "Documento",
    texto: "La guía de servicio de los cuatro servicios nacionales.",
  },
  {
    titulo: "Materiales formativos",
    tipo: "Cursos",
    texto: "Itinerarios de formación para grupos y líderes.",
  },
  {
    titulo: "Biblioteca",
    tipo: "Archivo",
    texto: "Recursos para grupos de oración.",
  },
  {
    titulo: "Radio RCC",
    tipo: "Audio",
    texto: "La transmisión de la vida de la red.",
  },
];

/** Los canales oficiales de la red (dossier §3.7). */
export const canales = [
  { nombre: "Facebook", url: "https://facebook.com/rccrnvenezuela" },
  { nombre: "Instagram", url: "https://instagram.com/rccrnvenezuela" },
  { nombre: "YouTube", url: "https://youtube.com/@rccrednacionalvenezuela" },
];

/**
 * Los correos oficiales de la red (confirmados el 7/12/26): los del Área de
 * Medios de Comunicación. Sustituyen al correo que el Facebook publica como
 * contacto y que la organización no reconoce como suyo.
 */
export const correo = {
  area: "Medios de Comunicación",
  principal: "medios@rccrnv.com",
  alterno: "rccmediosnacional@gmail.com",
};
```

- [ ] **Step 4: Cambia los imports de la página**

`src/data/copy.ts` **no se borra aquí**: la sección de áreas todavía lo usa y sus
textos no existen en los módulos nuevos. Se borra en la Task 5, cuando esa
sección se sustituya por la de zonas. Lo que cambia ahora son los demás
imports de `src/pages/index.astro`:

Sustituye:

```ts
import { servicios, orientaciones, areas, recursos, datos } from "../data/copy";
```

por:

```ts
import { datos, servicios } from "../data/red";
import { orientaciones, recursos } from "../data/publicacion";
import { areas } from "../data/copy";
```

`areas` sigue viniendo del módulo viejo a propósito: la sección `#areas` se
sustituye en la Task 5 y hasta entonces necesita los textos que ya tiene. Por
eso **ningún commit de este plan deja el build roto**.

> El lema todavía no entra: `src/data/lema.ts` se crea en el paso 2 de esta
> tarea, pero el h1 del hero sigue escrito a mano hasta la Task 3. No es un
> problema: el h1 dice exactamente lo mismo que el módulo.

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -rn "data/copy" src/`
Expected: una coincidencia, en `src/pages/index.astro` (el import de `areas`).

- [ ] **Step 5: Quita las tres frases con «24 estados»**

El dossier no respalda esa cifra (spec §2, consecuencia 1) y la comprobación de datos la marca como no verificada. Vive en tres archivos:

**1. `src/pages/index.astro`, el atributo `description` de `<Base>`:**

```astro
<Base
  title="Renovación Carismática Red Nacional Venezuela"
  description="Grupos de oración en los 24 estados del país: cuatro servicios nacionales, una guía de servicio común y seis áreas de servicio."
>
```
→
```astro
<Base
  title="Renovación Carismática Red Nacional Venezuela"
  description="Una red de grupos de oración en cinco zonas de Venezuela, con sus cuatro servicios nacionales y una guía de servicio común."
>
```

**2. `src/layouts/Base.astro`, la descripción por defecto:**

```ts
  description = "Renovación Carismática Red Nacional Venezuela: una red de grupos de oración en los 24 estados del país.",
```
→
```ts
  description = "Renovación Carismática Católica Red Nacional Venezuela: una red de grupos de oración en cinco zonas del país.",
```

**3. `src/components/SiteFooter.astro`, el lede del pie:**

```astro
          <p class="footer__lede">
            La Renovación Carismática Católica en Venezuela: grupos de oración en
            los 24 estados.
          </p>
```
→
```astro
          <p class="footer__lede">
            La Renovación Carismática Católica en Venezuela: una red de grupos de
            oración en cinco zonas.
          </p>
```

Comprueba que no queda ninguna:

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -rn "24 estados" src/`
Expected: sin coincidencias.

- [ ] **Step 6: Ejecuta la comprobación de datos**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: `check-datos: todo cuadra`.

Si falla, lee el mensaje: cada línea dice qué recuento o qué frase no cuadra. Corrige el módulo, no la comprobación.

- [ ] **Step 7: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add src/data src/pages/index.astro src/layouts/Base.astro src/components/SiteFooter.astro
git commit -m "Datos: la organización de la red, el lema del ciclo y los canales reales"
```

---

### Task 3: El hero con los hechos verificados

**Files:**
- Modify: `src/pages/index.astro` (imports, hero, metadatos)
- Modify: `src/layouts/Base.astro` (descripción por defecto)

**Interfaces:**
- Consumes: `datos`, `servicios` de `../data/red`; `lema` de `../data/lema`; `orientaciones`, `recursos` de `../data/publicacion`.
- Produces: un hero que lee su lema y sus hechos de los módulos; la página con la descripción meta correcta.

- [ ] **Step 1: Cambia los imports de `src/pages/index.astro`**

El lema pasa a leerse del módulo. Sustituye:

```ts
import { datos, servicios } from "../data/red";
import { orientaciones, recursos } from "../data/publicacion";
import { areas } from "../data/copy";
```

por:

```ts
import { datos, servicios } from "../data/red";
import { lema } from "../data/lema";
import { orientaciones, recursos } from "../data/publicacion";
import { areas } from "../data/copy";
```

> `areas` sigue viniendo de `../data/copy`: la sección de áreas no se sustituye
> hasta la Task 5. `zonas`, `estructura` y `areas` del módulo nuevo llegan en las
> tareas 4 y 5, con las secciones que las usan.

- [ ] **Step 2: El título y las dos descripciones**

El título lleva «Católica»: es el nombre oficial de la organización.

En `src/pages/index.astro`, sustituye:

```astro
  title="Renovación Carismática Red Nacional Venezuela"
```

por:

```astro
  title="Renovación Carismática Católica Red Nacional Venezuela"
```

Las dos descripciones ya no dicen «24 estados»: se cambiaron en la Task 2, paso 5. Comprueba que es así:

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -rn "24 estados\|seis áreas" src/`
Expected: sin coincidencias.

- [ ] **Step 3: El lema, desde el módulo**

En `src/pages/index.astro`, sustituye el `<h1>` del hero:

```astro
          <h1 id="hero-h" class="hero__lema">
            «Glorifica al Señor Jerusalén, a tu Dios alaba, oh Sión»
          </h1>
          <p class="hero__cita">(Sal 147,12)</p>
```

por:

```astro
          <h1 id="hero-h" class="hero__lema">{lema.texto}</h1>
          <p class="hero__cita">{lema.cita}</p>
```

- [ ] **Step 4: El lead del hero**

Sustituye el texto del `.hero__lead`:

```astro
              <p class="hero__lead">
                Cuatro servicios nacionales y una guía de servicio común para
                los grupos de oración de todo el país.
              </p>
```

por:

```astro
              <p class="hero__lead">
                Una red de grupos de oración en cinco zonas del país, con cuatro
                servicios nacionales y una guía de servicio común.
              </p>
```

- [ ] **Step 5: Los hechos del hero**

Los `datos` ya vienen del módulo nuevo (Task 2), así que el bloque del hero **no
cambia**: sigue siendo el `<dl class="hero__facts hero__facts--col span-5 start-8">`
que mapea `datos`. Lo que cambia es lo que dice: ahora muestra 5 zonas, 8 áreas
y 1973.

Confirma que el bloque sigue siendo este y que no queda ninguna copia a mano:

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -n "hero__facts" -A 10 src/pages/index.astro | head -14`
Expected: el `<dl>` con `datos.map(...)` intacto.

- [ ] **Step 6: Compueba y construye**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: `check-datos: todo cuadra`

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && npx astro build`
Expected: `1 page(s) built` sin errores. Si Astro protesta de `data/copy`, es que quedó un import sin cambiar: búscalo con `grep -rn "data/copy" src/` y arréglalo.

- [ ] **Step 7: Linter de copy**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs src/pages/index.astro --kind service`
Expected: `0 FAIL` (el WARN de los `═══` de los comentarios es un falso positivo conocido).

- [ ] **Step 8: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add src/pages/index.astro src/layouts/Base.astro
git commit -m "Hero: los hechos verificados de la red y el lema desde un solo módulo"
```

---

### Task 4: La pantalla de organización

**Files:**
- Modify: `src/pages/index.astro` (nueva sección + estilos)

**Interfaces:**
- Consumes: `estructura`, `areas` de `../data/red`.
- Produces: la sección `#organizacion` con id, encabezado y contenido.

- [ ] **Step 1: Añade la sección después de la guía**

Primero, en `src/pages/index.astro`, amplía el import de `../data/red` **con un
alias**. La razón: la sección `#areas` que sigue en pantalla (la que se
sustituye en la Task 5) usa todavía las seis áreas antiguas con su texto, que
vienen de `../data/copy`; las ocho de la banda nueva vienen de `../data/red`.

```ts
import { datos, servicios, estructura, areas as areasServicio } from "../data/red";
import { orientaciones, recursos } from "../data/publicacion";
import { areas } from "../data/copy";
```

Las ocho áreas de la banda se leen con `areasServicio`. En la Task 5, cuando
la sección de áreas desaparezca, el alias sobra: el import vuelve a ser `areas`
a secas.

Después, justo después del `</section>` que cierra la sección
de la guía (`id="guia"`) y antes de la sección de áreas, inserta:

```astro
    <!-- ═══ ORGANIZACIÓN ═══
         La cadena real de la red: grupo, parroquia, zona, comité nacional y
         los asesores que guían. Seis niveles con el mismo bloque de la página,
         y debajo quién coordina y las ocho áreas. -->
    <section class="section" id="organizacion" aria-labelledby="organizacion-h">
      <div class="wrap">
        <div class="section-head">
          <p class="t-label">Organización</p>
          <h2 id="organizacion-h">Cómo está organizada la red</h2>
          <p>
            La red no tiene personalidad jurídica propia: trabaja bajo la
            autoridad de la jerarquía eclesial, y su Coordinación Nacional se
            elige por dos años, bajo la guía de los obispos asesores.
          </p>
        </div>

        <ol class="niveles">
          {
            estructura.map((e) => (
              <li class="nivel">
                <p class="num t-label">{e.n}</p>
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </li>
            ))
          }
        </ol>

        <p class="coordinacion">
          Coordinación Nacional: <strong>Nasyuris Hernández</strong>, desde
          noviembre de 2026, elegida por dos años bajo la guía de los obispos
          asesores.
        </p>

        <div class="areas-banda">
          <h3 class="sub">Ocho áreas de servicio</h3>
          <ul class="areas areas--linea">
            {
              areasServicio.map((a) => (
                <li>{a.titulo}</li>
              ))
            }
          </ul>
        </div>
      </div>
    </section>
```

- [ ] **Step 2: Los estilos de la sección**

Añade al `<style>` de `src/pages/index.astro`, después del bloque de la guía:

```css
  /* ── Organización ────────────────────────────────────────────────────────
     La cadena de la red: seis niveles con el mismo bloque de la página
     (filete, número en el acento, título, texto). Dos columnas de tres. */
  /* El aire del encabezado: aquí la sección trae mucha gente y el del kit
     (48 px) no cabe; esta sección baja a 32 px para que el contenido respire
     dentro de su caja. */
  #organizacion .section-head {
    margin-bottom: var(--s-6);
  }
  .niveles {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--gutter);
    row-gap: 0;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .nivel {
    display: grid;
    grid-template-columns: 2.5rem 1fr;
    column-gap: var(--s-4);
    align-content: start;
    padding-block: var(--s-3);
    border-top: 1px solid var(--line);
  }
  .nivel .num {
    grid-column: 1;
    grid-row: 1 / 3;
    padding-top: 2px;
  }
  .nivel h3 {
    grid-column: 2;
    font-family: var(--font-display);
    font-weight: var(--display-weight);
    font-size: var(--t-card);
    line-height: 1.3;
    letter-spacing: -0.01em;
    hyphens: none;
  }
  .nivel p:last-child {
    grid-column: 2;
    color: var(--muted);
    font-size: var(--t-small);
    line-height: 1.5;
  }
  /* Quién coordina: una línea, con el nombre en el acento. */
  .coordinacion {
    margin-top: var(--s-5);
    padding-top: var(--s-4);
    border-top: 1px solid var(--line);
    font-size: var(--t-lead);
    line-height: 1.5;
    max-width: 62ch;
  }
  .coordinacion strong {
    font-weight: 500;
    color: var(--action);
  }
  /* La banda de las ocho áreas: el bloque que la sostiene. */
  .areas-banda {
    margin-top: var(--s-6);
  }
  /* La banda va DESPUÉS de las reglas de `.areas` del bloque viejo: si no, la
     rejilla de tres columnas gana y la banda sale en tres columnas en vez de
     en una línea. En la Task 5 se borra `.areas` y esta regla se queda. */
  .areas--linea {
    display: flex;
    flex-wrap: wrap;
    gap: 0 var(--s-5);
    list-style: none;
    margin: 0;
    padding: 0;
    color: var(--muted);
    font-size: var(--t-small);
  }
  .areas--linea li {
    min-width: 0;
  }
```

- [ ] **Step 3: Una columna en tableta y teléfono**

Añade al final del `<style>` de `src/pages/index.astro`, junto a las demás
media queries del archivo:

```css
  @media (max-width: 767px) {
    .niveles {
      grid-template-columns: 1fr;
    }
  }
```

- [ ] **Step 4: Compueba y construye**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: `check-datos: todo cuadra`

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && npx astro build`
Expected: `1 page(s) built`.

- [ ] **Step 5: El arnés**

Con el dev server levantado (`npx astro dev --port 4322 --host 127.0.0.1`, en
segundo plano), ejecuta en el navegador integrado la skill
`browser-use:control-in-app-browser` con `run_script` y `path` apuntando a
`tools/run-check.js` (ruta absoluta: `/Users/august/Dev/personal/RCC/rccrnv-web/tools/run-check.js`).

Expected: `"findings": []`.

Si aparece `section-height` para `organizacion` (la sección mide más de una
pantalla), baja en este orden: primero el `padding-block` de `.nivel`, de
`--s-5` a `--s-4`; después, el `font-size` del texto de `.nivel p:last-child`, de
`--t-body` a `--t-small`; después, pon los seis niveles en tres columnas
(`grid-template-columns: repeat(3, minmax(0, 1fr))` en `.niveles`). Si con eso
todavía no cabe, quita la banda de las ocho áreas (el `<div class="areas-banda">`),
que es secundaria (spec, P3), y **avisa a August**: el «8» del hero depende de
esa banda.

> **Decisión de August, 7/12/26:** la banda **se queda**. La sección no cabía en
> su caja de contenido (704 px de contenido en una caja de 660 px), y en vez de
> quitar la banda se ajustó el aire: el `padding-block` de los niveles a
> `--s-3`, los márgenes y el `padding` de la línea de coordinación un paso más
> abajo, la separación de fila de la banda a 0, la lista de la banda a
> `--t-small` y el aire del encabezado de la sección a 32 px. Resultado medido a
> 1440×900: 666 px de contenido en una caja de 708 px, 114 px hasta el borde de
> la sección y 234 px de hueco hasta el encabezado siguiente.

- [ ] **Step 6: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add src/pages/index.astro
git commit -m "Sección: cómo está organizada la red, con la cadena de niveles y las áreas"
```

---

### Task 5: Las cinco zonas

**Files:**
- Modify: `src/pages/index.astro` (sección de áreas → sección de zonas)

**Interfaces:**
- Consumes: `zonas` de `../data/red`; `recursos` de `../data/publicacion`.
- Produces: la sección `#zonas` con el id `recursos` dentro, como hasta ahora.

- [ ] **Step 1: Cambia la sección de áreas por la de zonas**

Primero, en `src/pages/index.astro`, amplía el import de `../data/red` y
retira el de `../data/copy`:

```ts
import { datos, servicios, estructura, areas, zonas } from "../data/red";
```

(la línea `import { areas } from "../data/copy";` desaparece: a partir de aquí
las áreas son las ocho del módulo nuevo).

Y en la banda de la sección de organización, el alias se queda sin alias: donde
decía `areasServicio.map` ahora dice `areas.map`.

Después, sustituye el bloque completo de la sección de áreas
(`<section class="section" id="areas" ...> … </section>`) por:

```astro
    <!-- ═══ ZONAS Y RECURSOS ═══
         Las cinco zonas de la red, sin ciudades: las sedes documentadas son de
         misiones y retiros concretos y alternan cada año. A la derecha, lo que
         la red publica. -->
    <section class="section" id="zonas" aria-labelledby="zonas-h">
      <div class="wrap">
        <div class="section-head">
          <p class="t-label">Zonas</p>
          <h2 id="zonas-h">Cinco zonas para todo el país</h2>
          <p>
            La red se organiza en cinco zonas, cada una con su coordinador y sus
            circunscripciones eclesiales. En cada zona se celebran los retiros,
            las asambleas y la Misión Evangelizadora que la red realiza de forma
            simultánea en todo el país.
          </p>
        </div>

        <div class="areas-grid">
          <div class="group">
            <h3 class="sub">Las cinco zonas</h3>
            <ul class="zonas">
              {
                zonas.map((z) => (
                  <li class="zona">
                    <span class="zona__n num t-label">{z.n}</span>
                    <h4>{z.titulo}</h4>
                  </li>
                ))
              }
            </ul>
          </div>

          <div class="group">
            <h3 class="sub">Lo que la red publica</h3>
            <ul class="recursos" id="recursos">
              {
                recursos.map((r) => (
                  <li class="recurso">
                    <h3>{r.titulo}</h3>
                    <p class="t-label">{r.tipo}</p>
                    <p>{r.texto}</p>
                  </li>
                ))
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
```

- [ ] **Step 2: Los estilos de las zonas**

Sustituye el bloque de estilos `.areas { … }`, `.area { … }`, `.area__n { … }` y
`.area h4 { … }` y `.area p:last-child { … }` del `<style>` por:

```css
  /* Las cinco zonas: los nombres en grande, uno por fila, con filete. Es el
     bloque de la página, pero sin texto: el nombre de la zona es el bloque. */
  .zonas {
    display: grid;
    grid-template-columns: 1fr;
    row-gap: 0;
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .zona {
    display: grid;
    grid-template-columns: 2.5rem 1fr;
    column-gap: var(--s-4);
    align-items: baseline;
    padding-block: var(--s-4);
    border-top: 1px solid var(--line);
  }
  .zona__n {
    grid-column: 1;
    color: var(--action);
    padding-top: 2px;
  }
  .zona h4 {
    grid-column: 2;
    font-family: var(--font-display);
    font-weight: var(--display-weight);
    font-size: var(--t-h3);
    line-height: 1.2;
    letter-spacing: -0.015em;
    hyphens: none;
  }
```

> La banda de las ocho áreas de la Task 4 usa `.areas--linea`, una clase
> aparte: **no toques `.areas--linea`**. Pero las reglas de `.areas` que quedan
> sueltas en las media queries (los `grid-template-columns` de 1279px, 767px y
> 639px) se van con el bloque viejo: bórralas, o el navegador seguirá aplicando
> una rejilla de tres columnas a la banda de las ocho áreas.
>
> Ojo al orden: en la Task 4 el modificador `.areas--linea` quedó **después**
> de `.areas` en la cascada, porque si no la rejilla de tres columnas del
> bloque viejo gana y la banda sale en tres columnas en vez de en una línea.
> Al borrar `.areas`, `.areas--linea` se queda donde está.

- [ ] **Step 3: Arregla los enlaces que apuntaban a `#areas` y borra el módulo viejo**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -rn "#areas" src/`
Expected: coincidencias en `src/components/SiteHeader.astro` y en
`src/components/SiteFooter.astro`.

En `src/components/SiteHeader.astro`, sustituye el `links` por defecto:

```ts
  links = [
    { label: "Servicios", href: "#servicios" },
    { label: "Guía de servicio", href: "#guia" },
    { label: "Organización", href: "#organizacion" },
    { label: "Zonas", href: "#zonas" },
  ],
```

En el footer, el enlace «Áreas de servicio» pasa a llamarse «Zonas» y a
apuntar a `#zonas` (la columna «La red» se reescribe entera en la Task 6).

Ahora que la sección de áreas ya no existe, el módulo viejo se va:

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
rm src/data/copy.ts
```

Y nada lo importa ya:

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && grep -rn "data/copy" src/`
Expected: sin coincidencias.

- [ ] **Step 4: Compueba y construye**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: `check-datos: todo cuadra`

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && npx astro build`
Expected: `1 page(s) built`.

- [ ] **Step 5: El arnés**

Run_script con `path` = `/Users/august/Dev/personal/RCC/rccrnv-web/tools/run-check.js`.
Expected: `"findings": []`.

- [ ] **Step 6: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add src/data src/pages/index.astro src/components/SiteHeader.astro src/components/SiteFooter.astro
git commit -m "Sección: las cinco zonas de la red, en lugar de las áreas del sitio viejo"
```

---

### Task 6: El cierre con los canales reales

**Files:**
- Modify: `src/components/SiteFooter.astro`

**Interfaces:**
- Consumes: `canales`, `correo` de `../data/publicacion`.
- Produces: el cierre con un botón `mailto:` y los tres canales; las columnas del pie con las secciones nuevas.

- [ ] **Step 1: Los imports y los datos del pie**

En `src/components/SiteFooter.astro`, añade debajo del `---` inicial (antes del
bloque `const columnas = [`):

```ts
import { canales, correo } from "../data/publicacion";
```

Y sustituye el array `columnas` por:

```ts
const columnas = [
  {
    titulo: "La red",
    enlaces: [
      { label: "Servicios nacionales", href: "#servicios" },
      { label: "Guía de servicio", href: "#guia" },
      { label: "Organización", href: "#organizacion" },
      { label: "Zonas", href: "#zonas" },
    ],
  },
  {
    titulo: "Lo que publicamos",
    enlaces: [
      { label: "Orientaciones pastorales", href: "#recursos" },
      { label: "Materiales formativos", href: "#recursos" },
      { label: "Biblioteca", href: "#recursos" },
      { label: "Radio RCC", href: "#recursos" },
    ],
  },
];
```

- [ ] **Step 2: El botón del cierre**

Sustituye:

```astro
      <a class="btn btn--primary btn--xl" href={ctaHref}>
        {cta}
        <svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path class="m-arrow__stem" d="M1 6h8"></path>
          <path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"></path>
        </svg>
      </a>
```

por:

```astro
      <a class="btn btn--primary btn--xl" href={`mailto:${correo.principal}`}>
        Escríbenos
        <svg class="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
          <path class="m-arrow__stem" d="M1 6h8"></path>
          <path class="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5"></path>
        </svg>
      </a>

      <p class="correos">
        <span>{correo.area}:</span>
        <a href={`mailto:${correo.principal}`}>{correo.principal}</a>
        <span aria-hidden="true">·</span>
        <a href={`mailto:${correo.alterno}`}>{correo.alterno}</a>
      </p>

      <ul class="canales">
        {
          canales.map((c) => (
            <li>
              <a class="link" href={c.url} rel="me noopener">
                {c.nombre}
              </a>
            </li>
          ))
        }
      </ul>
```

Quita los dos props que quedan sin uso: en el bloque `interface Props` borra las
líneas `cta?: string;` y `ctaHref?: string;`, y en la desestructuración borra las
dos líneas `cta = "Encuentra tu grupo",` y `ctaHref = "#contacto",`. La página
llama al pie sin props (`<SiteFooter />` en `index.astro`), así que nadie los
pasa: se pueden borrar sin más. Y si el bloque `interface Props` y la
desestructuración se quedan vacíos, bórralos enteros: no dejan nada que hacer.

- [ ] **Step 3: El lede del pie**

Sustituye:

```astro
          <p class="footer__lede">
            La Renovación Carismática Católica en Venezuela: grupos de oración en
            los 24 estados.
          </p>
```

por:

```astro
          <p class="footer__lede">
            La Renovación Carismática Católica en Venezuela: una red de grupos de
            oración en cinco zonas.
          </p>
```

- [ ] **Step 4: Los estilos de los canales**

Añade al `<style>` de `src/components/SiteFooter.astro`:

```css
  /* Los canales oficiales: enlaces planos con flecha, como pide el kit. */
  .canales {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-3) var(--s-6);
    list-style: none;
    margin: var(--s-6) 0 0;
    padding: 0;
  }
```

- [ ] **Step 5: Los nombres de la organización en el header y en el pie**

El nombre oficial es «Renovación Carismática Católica Red Nacional Venezuela»:
ya aparece en el `<title>` y en las descripciones, pero se quedó atrás en los
textos alternativos y en las etiquetas de accesibilidad del header y del pie.

En `src/components/SiteHeader.astro`, la etiqueta del logo:

```astro
  <a class="nav__logo" href="#top" aria-label="Renovación Carismática Red Nacional Venezuela — inicio">
```
→
```astro
  <a class="nav__logo" href="#top" aria-label="Renovación Carismática Católica Red Nacional Venezuela — inicio">
```

Y en **los dos** archivos (`SiteHeader.astro` y `SiteFooter.astro`), el texto alternativo del logo:

```astro
              alt="Renovación Carismática Red Nacional Venezuela"
```
→
```astro
              alt="Renovación Carismática Católica Red Nacional Venezuela"
```

Y en `src/components/SiteFooter.astro`, la línea de créditos:

```astro
        <span>
          &copy; {new Date().getFullYear()} Renovación Carismática Red Nacional
          Venezuela
        </span>
```
→
```astro
        <span>
          &copy; {new Date().getFullYear()} Renovación Carismática Católica Red
          Nacional Venezuela
        </span>
```

> El texto alternativo lo lee el lector de pantalla: describe a la
> organización, y el nombre que se dice en voz alta es el que lleva «Católica».

- [ ] **Step 6: Compueba y construye**

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && node tools/check-datos.mjs`
Expected: `check-datos: todo cuadra`

Run: `cd /Users/august/Dev/personal/RCC/rccrnv-web && npx astro build`
Expected: `1 page(s) built`.

- [ ] **Step 7: El arnés y la revisión visual**

Run_script con `path` = `/Users/august/Dev/personal/RCC/rccrnv-web/tools/run-check.js`.
Expected: `"findings": []`.

Después, captura el cierre (con `tools/shot-view.js` a 1280×720, sección
`contacto`) y comprueba a ojo: el botón dice «Escríbenos», debajo están los tres
canales, y el lede ya no dice «24 estados».

- [ ] **Step 8: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add src/components/SiteFooter.astro src/components/SiteHeader.astro
git commit -m "Cierre: el correo de la red y los tres canales oficiales"
```

---

### Task 7: Reglas, vault y verificación final

**Files:**
- Modify: `DESIGN.md`
- Modify: `~/Dev/Obsidian/August/01 Proyectos/RCCRNV - Sitio web.md`
- Modify: `docs/superpowers/specs/2026-12-07-contenido-dossier-rccrnv-design.md` (marca P1 como resuelto)

**Interfaces:**
- Consumes: nada.
- Produces: las reglas escritas y el vault al día.

- [ ] **Step 1: Las cuatro reglas en `DESIGN.md`**

Añade al final de la sección `## Contenido` de `DESIGN.md`:

```markdown
- **El vocabulario de la organización es el de la web:** red, barca, parresia,
  mar adentro, puertos seguros, Kerygma, Bautismo en el Espíritu. No se traducen
  ni se sustituyen por sinónimos.
  <!-- 2026-12-07: el dossier «RCCRNV 2026 — Misión, Visión y Valores» da el
       léxico propio de la organización -->

- **Nada que no esté verificado.** Toda cifra, nombre o fecha sale del dossier
  verificado o del sitio viejo de la propia organización. Lo que el dossier marca
  como no verificado no aparece en ninguna parte de la página.
  <!-- 2026-12-07: dossier §10 -->

- **El lema es un dato de ciclo, no un adorno.** Vive en `src/data/lema.ts` y en
  ningún otro sitio: cuando la organización cambie de lema, se cambia ahí.
  <!-- 2026-12-07 -->

- **El copy del sitio viejo no se reescribe.** Las orientaciones y los recursos
  son contenido de la propia organización: se conservan tal cual.
  <!-- 2026-12-07 -->
```

- [ ] **Step 2: Limpia lo que quedó mirando a una página que ya no existe**

Tres cosas se quedaron obsoletas con el cambio de la sección de áreas a la de
zonas:

1. `tools/probe-areas.js` sondea la sección `#areas`, que esta tarea sustituyó
   por la de zonas: el script ahora lanza un error. Bórralo:

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
rm tools/probe-areas.js
```

2. `tools/probe-mobile.js` tiene tres textos de prueba con «los 24 estados» y
   «toda Venezuela», que ya no existen en la página. Pon los del hero actual:

```js
  const leads = [
    'Una red de grupos de oración en cinco zonas del país, con cuatro servicios nacionales y una guía de servicio común.',
    'La Renovación Carismática Católica en Venezuela: una red de grupos de oración en cinco zonas.',
    'Una red de grupos de oración en cinco zonas de Venezuela, con sus cuatro servicios nacionales y una guía de servicio común.',
  ];
```

3. En `src/pages/index.astro`, el comentario que explica por qué `.areas--linea`
   va después de `.areas` ya no tiene sentido: `.areas` ya no existe. Reescríbelo
   así:

```css
  /* La banda de las ocho áreas: una línea de nombres, sin cajas. */
```

4. Y en el mismo archivo, la banda todavía lleva la clase `areas` de la sección
   vieja, que ya no tiene ninguna regla. Quítale el nombre suelto:

```astro
          <ul class="areas areas--linea">
```
→
```astro
          <ul class="areas--linea">
```

5. Y la regla que hace que las secciones crezcan cuando el contenido no cabe.
   El kit fija cada sección a una pantalla exacta (`height: 100svh`) a partir de
   1280 px de ancho, y **entre 640 y 1279 px las deja crecer** para que el
   contenido no se solape con la sección siguiente. A 1280×720 —una pantalla
   baja, muy común en un portátil— el contenido se salía encima de la sección
   de abajo. Aplica el mismo patrón del kit a todos los anchos:

```css
  /* El kit deja que la sección crezca entre 640 y 1279 px; a partir de 1280 la
     fija a una pantalla exacta, y el contenido que no cabe se sale encima de la
     sección siguiente. Con una pantalla baja (1280×720, muy común en un
     portátil) eso se ve. Aquí las secciones crecen siempre: si el contenido
     cabe, la sección mide una pantalla exacta; si no cabe, crece, nunca se
     solapa. Es el mismo patrón que el pie ya usa. El hero queda fuera: tiene
     que medir la primera pantalla y solo la primera. */
  main > :is(section, .section):not(.hero, .section--hero) {
    height: auto;
    min-height: calc(var(--h, 1) * 100svh);
  }
```

> Con la regla puesta, la sección de zonas medía 951 px a 1440×900: su contenido
> (759 px) no cabía en la caja de una pantalla (708 px). Se ajustó el
> espaciado —el padding de los recursos, el aire del encabezado y la
> separación de la banda— para que el contenido mida 703 px y la sección vuelva
> a medir 900 px exactos.

> Y comprueba que ninguna otra sonda apunte a una sección que ya no está:
> `grep -rn "querySelector('#" tools/` no debe devolver `#areas`.

- [ ] **Step 3: El vault**

En `~/Dev/Obsidian/August/01 Proyectos/RCCRNV - Sitio web.md`:

- En `## Estado`, cambia «Cinco pantallas: hero (premises + logo oficial + lema nacional), servicios, guía de servicio, áreas con recursos dentro y cierre.» por «Seis pantallas: hero (premisa + logo oficial + lema del ciclo), servicios, guía de servicio, organización (la cadena de la red y las ocho áreas), zonas con recursos dentro y cierre con los canales reales.»
- Añade a `## Decisiones` una fila: `| 2026-12-07 | El contenido de la home sale del dossier verificado; fuera «24 estados» y «6 áreas» | El dossier no respalda esas dos cifras: los hechos son 5 zonas, 8 áreas y desde 1973 |`
- Añade a `## Decisiones` una fila: `| 2026-12-07 | Fuera la pantalla del año (pilares y valores) | El lema del ciclo cambió en el ANASER 2026; ese documento pertenece al ciclo anterior |`
- Añade a `## Registro`: `- 2026-12-07: home reconstruida con el contenido del dossier: sección de organización (cadena de seis niveles + las ocho áreas), sección de las cinco zonas, cierre con el correo y los tres canales reales, y `tools/check-datos.mjs` como comprobación de contenido contra el dossier.`
- En `## Próximos pasos`, añade: `- [ ] Confirmar con la organización que el correo publicado sigue vigente (spec P7).` y `- [ ] Confirmar los dos servicios del sitio viejo que el dossier no verifica: «Red de Intercesión Nacional» y «Servicio Nacional de Liberación» (spec P4).`

- [ ] **Step 4: Actualiza la tabla de pendientes del spec**

En `docs/superpowers/specs/2026-12-07-contenido-dossier-rccrnv-design.md`, la
tabla de §8 cambia en cuatro filas y gana una. Las filas P1, P6 y P7 se dejan
como están salvo donde se dice lo contrario:

```markdown
| P2 | **Cerrado el 7/12/26:** la organización confirmó que las áreas de servicio son ocho. No hay «Comunicación» duplicada, ni «M.C.S.» ni «Parresía» que desplegar | — |
| P3 | La banda de las ocho áreas se ha implementado; se puede quitar (y con ella, el «8» del hero) | August |
| P4 | «Red de Intercesión Nacional» y «Servicio Nacional de Liberación» vienen del sitio viejo y el dossier no los verifica: se mantienen | La organización |
| P5 | La invitación de colaborador a `rccrnv/landing` sigue pendiente en la API (responde 404 al aceptarla): el repo está vacío y el build de la plataforma falla | August |
| P7 | **Resuelto el 7/12/26:** el correo que se publicaba no era de la organización. Los únicos oficiales son `medios@rccrnv.com` y `rccmediosnacional@gmail.com` (Área de Medios de Comunicación); el anterior no aparece en ningún sitio | — |
| P8 | **Nuevo:** el texto secundario va a 6.22:1 (`--muted`), por debajo del 7:1 que pide el spec. Se mantiene por coherencia con los bloques que ya estaban en producción; decidir si se sube de tono | August |
```

> No toques el resto de la tabla: P1 sigue tachada y P6 sigue siendo la decisión
> del dominio, que no cambia con este trabajo.

- [ ] **Step 5: Verificación final completa**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
node tools/check-datos.mjs
node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs src/pages/index.astro --kind service
node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs src/components/SiteFooter.astro src/components/SiteHeader.astro --kind service
npx astro build
git status --short
```

Expected: `check-datos: todo cuadra` · `0 FAIL` · `0 FAIL` · `1 page(s) built` · `git status`
limpio (o solo `docs/` sin commitear).

> El linter se pasa **también** sobre `src/components`: el copy del pie («Escríbenos»,
> «Organización») y el del header no entran en el chequeo si solo se mira la
> página.

- [ ] **Step 6: El arnés, la última pasada**

Run_script con `path` = `/Users/august/Dev/personal/RCC/rccrnv-web/tools/run-check.js`.
Expected: `"findings": []` en las cuatro medidas.

- [ ] **Step 7: Capturas de las seis pantallas**

Captura a **1440×900** cada sección: `top` (el hero), `servicios`, `guia`,
`organizacion`, `zonas` y `contacto` (el pie). Guárdalas en `docs/preview/` con
el nombre de la sección y el tamaño (`zonas-1440x900.png`, y así), a escala real
—sin reducir— y míralas: ninguna pantalla puede quedar con una franja vacía
abajo, el bloque de las zonas debe leerse en grande, la banda de las ocho
áreas tiene que verse en la pantalla de organización y el cierre debe mostrar
«Escríbenos» con los tres canales debajo.

> A 1440×900 es donde cada sección mide **una pantalla exacta**, así que es la
> única medida en la que la captura de una pantalla entera es la captura de la
> sección. A 1280×720 las secciones crecen (el contenido no cabe en una pantalla
> tan baja) y la captura sale reducida o recortada.

- [ ] **Step 8: Commit**

```bash
cd /Users/august/Dev/personal/RCC/rccrnv-web
git add DESIGN.md docs/
git commit -m "Reglas de contenido, capturas de las seis pantallas y cierre del trabajo"
```

- [ ] **Step 9: El vault, fuera del repo**

El vault (`~/Dev/Obsidian/August`) **no está versionado con git** —no tiene
`.git`—, así que allí no hay nada que commitear: la nota se guarda tal cual y se
da por hecha. Este repositorio no lo incluye y no lo va a incluir.

---

## Lo que este plan NO hace

- Publicar en `rccrnv/landing`: sigue faltando permiso de escritura para
  `faugustdev` (spec, P5). Este plan no lo resuelve.
- Registrar el dominio institucional (spec, P6).
- Escribir las subpáginas (fuera de alcance en el spec).
- Los pilares y los valores del documento 2026 (pertenecen al ciclo anterior).
