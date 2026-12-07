# Reglas de diseño — RCCRNV

Antes de construir o cambiar UI, lee este archivo.

Estas reglas son **taste**, no preferencias vagas: cada una viene de una corrección
concreta con su motivo. Si una regla y el código se contradicen, el código está mal.

---

## Color

- **La interfaz es neutra en su 90–95%. Un solo color de marca actúa como acento;
  el tricolor aparece como pinceladas mínimas, nunca como sistema.**
  Por qué: "En base a la paleta de colores, no es necesario ser tan obvios con el
  tricolor para hacer saber que somos de Venezuela. Basta con pinceladas de nuestro
  tricolor para hacerlo saber sutilmente pero de forma clara." (Esther, RCC Maracaibo,
  5/12/26 23:40)
  <!-- 2026-12-05: feedback de Esther sobre el tricolor -->
  En la práctica: `--marca-azul` es el acento (botón principal, enlaces, foco);
  `--marca-amarillo` y `--marca-rojo` solo como marcas diminutas — la fila de tres
  cuadrados del hero. Nunca como fondo de sección, nunca como bloque de texto.

- **El amarillo de marca nunca es texto sobre blanco.** Contraste 1.4:1.
  Solo funciona sobre azul de marca (8.1:1) o como marca gráfica.
  <!-- derivado del manual de identidad, pág. 8 -->

- **El logo conserva sus colores completos.** Es la única excepción a la neutralidad:
  la identidad tricolor ya la carga el archivo oficial. Nunca se tinta, se recorta ni
  se le añade texto.
  Por qué: "Uso de fondo o diseño que complique la legibilidad" y "Agregar texto al
  diseño establecido" están prohibidos por el manual (pág. 11).
  <!-- manual de identidad, pág. 11 -->

## Tipografía

- **Montserrat es la tipografía de la marca y no se sustituye.** El manual de identidad
  (pág. 9) la fija; es la voz tipográfica de la organización ante sus propios ojos —
  no una elección estética del diseñador.
  <!-- manual de identidad, pág. 9 -->
  Nota: el kit de `design-taste-frontend` prohíbe Montserrat. Aquí manda el manual del
  cliente, y la propia skill tiene la puerta de "colores del cliente".

- **Los titulares van en peso 400, nunca en 700 u 800.** El peso se lleva el tamaño y
  el tracking (-2% a -4%), no la negrita.
  Por qué: los titulares en negro los hacen leer como plantilla; el aire y el tamaño
  los hacen leer como un rótulo. *inferred* — a confirmar con el usuario.
  <!-- taste-skill design-taste-frontend, references/layout-v4.md §5 -->

- **Las etiquetas de sección van en 13 px, peso 500, sentence case.** Nunca mayúsculas
  trackeadas, nunca small caps.
  Por qué: las mayúsculas trackeadas gritan; esta es una organización que debe
  transmitir calma y orden.
  <!-- taste-skill, references/system.md §Type -->

- **El resalte va por contraste, no por color.** Nunca un bloque de color detrás de una
  palabra, nunca una barra de color bajo un texto. Como mucho, el color *dentro* de una
  palabra, una vez por página.
  <!-- taste-skill, references/system.md §Type -->

## Composición

- **Una sección por pantalla.** Cada `section` mide exactamente 1 o 2 pantallas
  (`height: calc(var(--h, 1) * 100svh)`), con su h2 primero. El hero ocupa la primera
  pantalla y solo la primera.
  Por qué: la lectura de esta página es por bloques, no un scroll infinito; un bloque
  corto en una pantalla grande se siente vacío y desordenado.
  <!-- taste-skill, house rule 3 -->

- **Una pantalla nunca lleva solo un encabezado.** Si una sección ocupa dos
  pantallas, la primera lleva el encabezado *y* su contenido, y la segunda lleva
  lo que sigue. Un encabezado solo sobre un suelo vacío se siente como un hueco
  roto en el ritmo.
  <!-- lección del montaje de la propuesta anterior: un .g2 con el .section-head solo
       en la primera fila dejaba media pantalla en blanco -->

- **Los bordes de contenido son iguales a izquierda y derecha.** `.wrap` mide
  `min(100% - 2 * var(--gut), 1280px)`; nada se sale a un solo lado.
  <!-- taste-skill, house rule 4 -->

- **La página se divide por cambio de fondo o por aire, nunca por reglas horizontales,
  sombras ni cajas de color.** Un filete puede cerrar cada fila de una lista, dentro de
  los bordes de contenido.
  <!-- taste-skill, references/layout-v4.md §2 -->

- **Un solo recurso de bloque en toda la página.** Filete de 1px, número en el acento,
  título, texto. Servicios, orientaciones, áreas y recursos son el mismo bloque con
  distinto contenido; ninguno es una tarjeta.
  Por qué: la sensación de orden que pide Esther se construye con la repetición del
  mismo bloque, no con la variedad de estilos.
  <!-- 2026-12-05: "de esta rescato la sensación de orden y pulcritud" (Esther) -->

- **Ningún pie de foto, ninguna descripción bajo una imagen.** Los créditos van en una
  sola línea al final del pie.
  <!-- taste-skill, house rule 1 -->

- **El cierre crece, nunca se solapa.** El kit reparte el `.closing__cta` en el resto
  de la pantalla y deja que sus hijos encogan: si el contenido no cabe, el botón queda
  aplastado sobre las columnas de enlaces. Aquí el cierre crece en vez de apretar.
  <!-- lección del montaje: a 1280x720 el botón medía 26px en vez de 68 -->

## Movimiento

- **Micro-animaciones discretas y sin inclinación 3D.** Una tarjeta enlazada se levanta 2 px,
  una foto hace zoom 1.02 dentro de su marco, un botón se hunde al pulsarse. Cada hero
  entra una sola vez al cargar. Un momento tipo-led por página, dos si la página es
  larga.
  <!-- taste-skill, house rule 5 -->

- **Sin efectos shader, sin escenas, sin WebGL, sin loops, sin fundidos al hacer
  scroll.** Esta es una página de organización, no de producto tecnológico.
  Por qué: "los grandes momentos de sitio premio" son para la industria técnica; en una
  red de oración suenan a plantilla.
  <!-- taste-skill, house rule 8 -->

## Fotografía

- **El hero es tipográfico.** Sin fotografía: las palabras sobre el suelo plano y los
  hechos de la red al pie. La página no tiene imágenes porque la organización todavía
  no tiene fotos propias, y una foto de banco con gente inventada daña la credibilidad
  de una organización real.
  <!-- taste-skill, house rule 6 y §Never; decisión del usuario el 7/12/26 -->

- **Cuando haya fotos propias, son reales y no posadas.** Fotografías de la vida de la
  red, con licencia y crédito verificable, nunca de stock disfrazado.
  <!-- taste-skill, house rule 6 -->

## Contenido

- **Todo dato factual es real.** Nombres, cargos, cifras, citas, direcciones y contactos
  vienen de la organización. Nunca se inventan reviews, testimonios, estadísticas ni
  nombres de personas.
  <!-- taste-skill, references/copy.md §What may be assumed -->

- **Los contactos de ejemplo viven en `.example`.** Ningún teléfono en formato real,
  ningún número de registro, coordenadas o código postal.
  <!-- taste-skill, house rule 9 -->

- **Un h1 dice qué es y para quién, no es un lema.** Los botones son verbo + objeto.
  Nada de "Learn more", "Descubre", "Explora".
  <!-- taste-skill, references/copy.md §Five rules -->
