/**
 * Copy de la landing: solo las áreas de servicio, y solo mientras la sección
 * `#areas` las necesite.
 *
 * Este módulo sobrevive únicamente por `areas`: la sección `#areas` todavía
 * renderiza el `texto` de cada área y los módulos nuevos solo traen los
 * nombres. Se borra en la Task 5, cuando esa sección se sustituya por la de
 * zonas. El resto de los datos ya viven en `src/data/red.ts` (los hechos, los
 * servicios, las zonas y la estructura de la red) y en
 * `src/data/publicacion.ts` (las orientaciones, los recursos y los canales).
 *
 * Reglas aplicadas (copy.md, copy-voice.md):
 *  - El h1 nombra la categoría y el lugar, no es una lema.
 *  - Un dato duro en la primera pantalla: las zonas, las áreas y el año.
 *  - Cada encabezado tiene un sustantivo.
 *  - Los botones son verbo + objeto. Nunca "Learn more", "Descubre", "Explora".
 *  - Nada inventado: las áreas vienen del sitio anterior de la organización.
 *    Los nombres de personas, cifras y citas que no estén verificados NO
 *    aparecen.
 *  - Ningún teléfono en formato real, contactos en .example.
 */

export const areas = [
  {
    titulo: "Juvenil",
    texto: "Formación y servicio para jóvenes que se forman en la fe.",
  },
  {
    titulo: "Familiar",
    texto: "Acompañamiento a familias que oran juntas.",
  },
  {
    titulo: "Infantil",
    texto: "Primera aproximación a la vida de oración.",
  },
  {
    titulo: "Social",
    texto: "Servicio a las personas más necesitadas.",
  },
  {
    titulo: "Comunidades",
    texto: "Vida comunitaria y presencia en la parroquia.",
  },
  {
    titulo: "Comunicación",
    texto: "Radio y medios de la red.",
  },
];
