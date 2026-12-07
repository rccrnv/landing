# RCCRNV — Sitio web

Nuevo sitio de la **Renovación Carismática Red Nacional Venezuela**, construido en
Astro. Una sola página por ahora: la landing.

La dirección sale del feedback del equipo de Maracaibo (WhatsApp, 5/12/26): la
diagramación sobria de **Editorial** con la limpieza de **Vigilia**, y el tricolor
como pincelada sutil en vez de sistema. Las reglas que de ahí salen, con su cita y
su motivo, están en [`DESIGN.md`](./DESIGN.md).

## Arrancar

```bash
npm install
npm run dev      # http://127.0.0.1:4322
npm run build    # genera dist/ estático
```

## La página

Seis pantallas, una por bloque:

| # | Bloque | Contenido |
|---|---|---|
| 1 | Hero | Tipográfico, sin fotografía. El lema del ciclo (Sal 147,12) en el titular; los hechos de la red al pie |
| 2 | Servicios | Los cuatro servicios nacionales, dos por fila, numerados 01—04 |
| 3 | Guía de servicio | El enunciado (el momento de la página) y las cinco orientaciones |
| 4 | Organización | La cadena de seis niveles, quién coordina y las ocho áreas de servicio |
| 5 | Zonas | Las cinco zonas y, a la derecha, lo que la red publica |
| 6 | Cierre | `footer.closing`: la llamada, los dos correos del área de medios, los tres canales y la fila legal |

## Sistema de diseño

El kit de `design-taste-frontend` es la estructura (una sección por pantalla, bordes
de contenido iguales, nav opaca con hairline, `footer.closing`, micro-animaciones y
un momento type-led por página). Sobre ese kit, `public/brand/marca.css` superpone
**solo la marca**.

### Color de marca (manual de identidad, pág. 8 — intocable)

| Token | Hex | Uso |
|---|---|---|
| `--marca-azul` | `#0003d6` | Acento único: botón principal, enlaces, foco, numerales |
| `--marca-rojo` | `#e9052a` | Pincelada mínima |
| `--marca-amarillo` | `#fdde00` | Pincelada mínima |
| `--marca-blanco` | `#ffffff` | Fondo y texto sobre oscuro |

El logo oficial conserva sus tres colores: es la identidad, no una pincelada.

### Contraste

| Combinación | Ratio | Uso |
|---|---|---|
| `#0003d6` sobre `#ffffff` | 13.1:1 | AAA — texto y enlaces |
| `#fdde00` sobre `#0003d6` | 8.1:1 | AAA — texto resaltado sobre azul |
| `#e9052a` sobre `#ffffff` | 4.6:1 | AA — solo titulares y textos grandes |
| `#fdde00` sobre `#ffffff` | 1.4:1 | **No usar como texto** — solo como marca gráfica |

### Tipografía

Montserrat (manual de identidad, pág. 9). Variable, servida localmente desde
`public/brand/Montserrat-Variable.ttf`. Los titulares en peso 400; las etiquetas en
13 px, peso 500, sentence case.

## Assets de marca

Los 12 logos oficiales (Horizontal, Imagotipo, Isotipo, Logotipo — en color, negro y
blanco) están en `../brand/logos-oficiales/`; los que usa el sitio, optimizados, en
`public/brand/`. La fuente y el manual original, en `../brand/`.

## Skills

El diseño salió de las skills instaladas a nivel de proyecto (no se versionan en el
repo: ocupan más de 40 MB y se reinstalan con estos comandos):

```bash
npx skills add emilkowalski/skills
npx skills add https://github.com/majinmagros/magros.ai-skills --skill impeccable-design
npx skills add leonxlnx/taste-skill
```

`skills-lock.json` deja registrado qué se instaló y de dónde.

## Verificación

Chrome headless no arranca en este sandbox, así que la revisión de layout se hace con
un arnés propio: `tools/` carga la página en un `iframe` del tamaño exacto de cada
medida (1440×900, 1024×768, 768×1024, 390×844) y mide sobre el DOM real — desbordes,
bordes desiguales, secciones que no caben en su pantalla, pies de foto, contraste,
elementos fijos y tamaño de toque.

```bash
npm run dev                      # en una terminal
# en otra: abrir el navegador y correr tools/run-check.js sobre el arnés
```

## Publicación

El sitio va a **`rccrnv.com`**, que es el dominio de la organización (el mismo
del correo oficial `medios@rccrnv.com`). El hosting ya está pagado y responde,
pero sirve la página de vacío por defecto de cPanel: falta subir el build.

El build es estático y sale con rutas relativas, así que funciona en la raíz
del dominio sin tocar nada. El paso a paso —construir, pasar las cuatro
puertas, subir a `public_html` y comprobar— está en
[`docs/runbook-publicacion.md`](./docs/runbook-publicacion.md), con lo que
falta pedir (las credenciales del hosting, que no están en este repo).

## Pendiente

- **Datos reales de la organización**: nombres y cargos de los delegados, contactos
  reales, contenido definitivo de las orientaciones.
- **Fotografía**: hoy no hay ninguna imagen. Cuando la organización tenga fotos propias
  de la red, el kit trae los heroes de foto y de split listos para sustituirlos.
- **Texto legal** de privacidad y términos (el pie solo lleva el copyright).
- **Subpáginas**: la landing es solo la home. Cuando se definan las rutas reales
  (áreas, guía de servicio, contacto), este mismo sistema las sostiene.
