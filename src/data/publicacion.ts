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
 * Los correos oficiales de la red (confirmados por la organización el
 * 7/12/26): los del Área de Medios de Comunicación.
 *
 * Sustituyen al correo que el Facebook de la red publica como contacto y que
 * la organización no reconoce como suyo: ese no aparece en ninguna parte de
 * la web.
 */
export const correo = {
  area: "Medios de Comunicación",
  principal: "medios@rccrnv.com",
  alterno: "rccmediosnacional@gmail.com",
};
