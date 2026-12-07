/**
 * Copy de la landing.
 *
 * Reglas aplicadas (copy.md, copy-voice.md):
 *  - El h1 nombra la categoría y el lugar, no es una lema.
 *  - Un dato duro en la primera pantalla: los 24 estados, los 4 servicios.
 *  - Cada encabezado tiene un sustantivo.
 *  - Los botones son verbo + objeto. Nunca "Learn more", "Descubre", "Explora".
 *  - Nada inventado: los servicios, las orientaciones, las áreas y los recursos
 *    vienen del sitio anterior de la organización. Los nombres de personas,
 *    cifras y citas que no estén verificados NO aparecen.
 *  - Ningún teléfono en formato real, contactos en .example.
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
      "Los delegados de cada arquidiócesis y diócesis sostienen la unidad de la red en todo el territorio.",
  },
  {
    n: "04",
    titulo: "Comité Nacional de Servicio",
    texto:
      "El equipo que coordina los ministerios, las áreas de servicio y la comunicación de la red.",
  },
];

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

/** Los hechos de la red, al pie del hero. Todos verificados. */
export const datos = [
  { etiqueta: "Estados", valor: "24" },
  { etiqueta: "Servicios nacionales", valor: "4" },
  { etiqueta: "Áreas de servicio", valor: "6" },
  { etiqueta: "Orientaciones pastorales", valor: "5" },
];
