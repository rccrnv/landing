/**
 * La organización de la red: qué es y cómo está montada.
 *
 * Fuente: dossier «Renovación Carismática Católica en Venezuela» (2026-12-07),
 * §3.2 (órganos nacionales), §3.3 (liderazgo), §3.4 (zonas) y §3.11 (relación
 * con la jerarquía). La lista de áreas de servicio la confirmó la organización
 * (8/12/26) y no viene del dossier: §3.9 contaba con los nombres de la agenda
 * nacional 2025, que son actividades, no áreas. La referencia de cada línea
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
 * lectura que se había hecho del dossier §3.9: allí se contamos con los
 * nombres de la agenda nacional 2025, que son actividades y programas
 * («Sanación y Liberación», «Diakonía», «Koinonia», «Parresía», «Escuelas de
 * Formación «Pablo»», «M.C.S.») y no áreas. «Comunicación» y «Medios de
 * Comunicación» eran la misma área.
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
