# Ideas: dar contraste a la página sin perder la neutralidad

> Documento de ideas. **Nada de esto está implementado**: la página sigue con
> `--p-bg: #ffffff`. Aquí solo se razona qué se puede hacer, con qué reglas
> del kit y con qué números de contraste medidos.

## Por qué se siente plana

Hoy la página tiene tres tonos y casi ninguno se ve:

| Token | Valor | Diferencia con el fondo |
|---|---|---|
| `--p-bg` | `#ffffff` | — |
| `--p-surface` | `#f7f7fb` | 2 % más oscuro: invisible |
| `--p-ink` | `#0b0c1e` | 19.34:1 (texto) |
| `--p-muted` | `#5b5f7d` | 6.22:1 (etiqueta) |
| `--p-accent` | `#0003d6` | 10.58:1 |

El resultado es un campo blanco continuo: la única estructura son filetes de
1 px al 12–15 % de la tinta y tres zonas azules (el botón, los numerales y la
cita). Es exactamente la paleta que trae la skill en el punto 0 de
`library/palettes.json`, *"white-link-blue" / Sheet and biro*:
*"White holds the whole page with black type, one grey for secondary lines and
a pale grey step for tiles and inputs"*. Es un sistema válido, pero su propia
respuesta al blanco plano es **una banda negra de una pantalla**, no un tono
distinto.

## Lo que el kit permite y lo que no

De `references/backgrounds.md` y `references/system.md`:

- **El fondo principal puede ser un tono, no blanco.** *"--g-main: white, or a
  tint of lightness 0.80 to 0.97 with low saturation (channel spread 0.12 or
  less), taken from the client: a place's walls, paper or shopfront … warm
  greys for a service"*. Y: *"Never pure-white panels on a cream page"*.
- **Una superficie más oscura que el fondo**, del mismo tono (20° de diferencia
  máxima), entre 0.06 y 0.15 más oscura, nunca por debajo de L 0.70.
- **Una sola sección oscura** (L ≤ 0.05), de una pantalla, en la mitad de la
  página o después, nunca justo debajo del hero; el pie puede ser oscuro.
- **Una sola banda de marca** (`.ground-brand`): el color de la marca en una
  sección, en la segunda mitad, con todas las palabras a 7:1 y el botón
  principal invertido.
- **Los cambios de fondo van en bloques grandes, en el borde de la sección.**
  Nunca sobre el `.wrap`, nunca una banda dentro de una sección, nunca una
  regla entre secciones.
- **Un solo acento.** El tricolor vive en el logo oficial.

Y lo que **queda fuera** para una página de servicio u organización
(*"Other kinds stay flat"*):

> *every ground and panel is a flat CSS colour … No gradient, grain, paper,
> halo, texture, pattern, glass, contour, canvas, `backdrop-filter`, gradient
> mask, or shadow or tint on the interface.*

Los 16 fondos CSS de la skill (`mist`, `halo`, `sand`, `sky`, `sage`,
`painting`, `grain`, `dusk`, `field`, `horizon`, `deep`…) son **solo para
páginas tech**. Si el contraste viene de efectos, la página deja de ser una
página de organización. La sombra del logo es la única excepción, y la pidió la
organización.

> El manual de identidad (pág. 8 y 11) no impide ninguna de estas opciones: fija
> los cuatro hex de la paleta y prohíbe agregar texto al logo, modificarlo o
> usar un fondo que comprometa su legibilidad. Sobre papel cálido el logo
> mantiene su contraste; sobre azul de marca, mejor.

## Las cuatro direcciones

### A — Papel cálido (todo el sitio)

El fondo deja de ser blanco y pasa a papel; la tinta se vuelve casi negra
**caliente**; la superficie es un paso más de papel. La página se lee como
editorial impreso: el aire, el filete y la tinta, como la dirección que Esther
rescató.

```
--p-bg:      #f4f1ea   papel marfil
--p-surface: #e9e5db   un paso más de papel
--p-ink:     #1b1815   casi negro cálido
--p-muted:   #6b6459   gris cálido
--p-accent:  #0003d6   el azul de marca, igual
```

| Par | Ratio | Umbral del kit |
|---|---|---|
| tinta / fondo | 15.67:1 | 7:1 ✓ |
| muted / fondo | 5.18:1 | 4.5:1 ✓ |
| muted / superficie | 4.65:1 | 4.5:1 ✓ |
| azul / fondo | 9.38:1 | 3:1 ✓ |

Es la paleta #9 *"green-mat-chocolate"* de la skill (hueso y chocolate, con un
verde gastado en un solo bloque), traducida al azul de la marca. Es la que menos
contraste da y la que menos arriesga: el tricolor sigue intacto, solo en el logo.

**Esfuerzo:** 5 tokens en `public/brand/marca.css`. No toca la maquetación.

### B — Una banda de marca (el azul ocupa una pantalla)

La página se queda en blanco, pero **una** sección —la guía de servicio, la
tercera de cinco, ya la que lleva el momento del «orden»— pasa a ser el azul de
marca con texto blanco. El botón principal se invierte dentro de esa banda.
Es el patrón de la paleta #22 *"cool-grey-cobalt"*:

> *Cobalt starts as the button and one highlighted sentence, takes one whole
> section as a flat field with white text, then returns as a single button
> block.*

| Par | Ratio | Umbral |
|---|---|---|
| blanco / azul de marca | 10.58:1 | 7:1 ✓ |
| amarillo de marca / azul de marca | 7.88:1 | 4.5:1 ✓ |

El amarillo entra **solo** como la palabra que se enciende («orden»): 7.88:1
sobre el azul, y es la pincelada del tricolor que Esther pedía, en el único
lugar donde el kit la autoriza.

**Riesgo:** es el movimiento más fuerte de la lista. Un campo de color
saturado es exactamente lo que «la interfaz es 90–95 % neutra» restringe; aquí
se rompería el 90 % en una pantalla de cinco. La mitigación es que la banda
sea una sola, al final de la primera mitad, y que el resto siga en papel.

### C — Tinta y superficie, sin tocar el fondo

El cambio mínimo que ya deshace la planitud: el fondo sigue siendo blanco,
pero la tinta pasa de azul-negro (#0b0c1e) a casi negra **caliente** y la
superficie de #f7f7fb (2 % de diferencia, invisible) pasa a un gris papel
visible. Los bloques dejan de flotar en un plano único porque por fin hay dos
planos con un escalón real.

```
--p-bg:      #ffffff   (no cambia)
--p-surface: #f0ede6   escalón visible
--p-ink:     #1b1815   casi negro cálido
--p-muted:   #6b6459
```

La skill lo pide textualmente en `system.md`: *"One near-black ink, **often
warm**, never #000"*.

**Riesgo:** bajo. Es el punto de partida razonable si nada más convence.

### D — Contraste de estructura, sin color (la más discreta)

Sin cambiar ni un hex: se sube el peso de los filetes (de 12 % a 15–18 % de la
tinta, que es lo que el kit permite), se usa el filete como columna vertebral de
las listas y se deja que el azul marque solo lo que ya marca. Es la lectura más
ortodoxa de las reglas, y la que menos satisface el "quiero que no sea tan
plano".

## Lo que no se puede (y por qué)

- **Un fondo con textura, grano, degradado o cristal**: prohibido para páginas
  de servicio (`backgrounds.md`, *"Other kinds stay flat"*).
- **Los fondos de la skill** (`sand`, `sky`, `sage`, `painting`, `halo`…): son
  tech. Meterlos sería copiar un producto de software.
- **Más de un acento**: el azul de marca es el único; el amarillo y el rojo no
  son color de texto (1.4:1 el amarillo sobre blanco).
- **Sombra o tinte en la interfaz**: solo la del logo.
- **Bandas dentro de una sección o sobre el `.wrap`**: el cambio de fondo va en
  el borde de la sección.
- **Reglas entre secciones**: se separa con aire o con el cambio de fondo.

## Cómo seguir

`impeccable-design` (skill instalada) abre el navegador con **tres versiones
en vivo** —móvil, tableta y escritorio— para elegir a ojo cuál funciona y
guardarla en el código. Es el camino natural después de elegir dirección:
prototipar A, B y C, mirarlas y quedarse con una.

Cuando se elija, el cambio se hace en `public/brand/marca.css` (los tokens) y
en el marcado de la sección que se invierte, y se vuelve a pasar el arnés
(`tools/run-check.js`) para comprobar que la sección sigue midiendo una
pantalla y que ningún texto baja de 7:1.
