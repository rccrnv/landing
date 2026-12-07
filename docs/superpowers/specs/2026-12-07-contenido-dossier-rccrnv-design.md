# Diseño: el contenido del dossier en la home de RCCRNV

- **Fecha:** 2026-12-07
- **Estado:** aprobado por August (mapa de seis pantallas) · pendiente su revisión de este documento
- **Alcance:** solo la home (`/`). Sin subpáginas.
- **Fuente de contenido:** `~/Dev/Obsidian/August/03 Recursos/Renovación Carismática Católica en Venezuela - Dossier.md` y sus anexos A y B.

---

## 1. Por qué

La home actual se montó con el copy del sitio viejo de la organización. El dossier
(compilado hoy) trae el contenido que faltaba: la estructura real de la red, las
cinco zonas, las ocho áreas y los canales oficiales. La web es además el
**primer sitio institucional** de la organización: hasta hoy ningún dominio
institucional resolvía (dossier §7).

Los cuatro pilares y los tres valores del documento «RCC RNV 2026» **no entran**:
el lema del ciclo cambió en el ANASER 2026 y ese documento pertenece al ciclo
anterior (decisión de August, 2026-12-07). La home se queda en seis pantallas.

## 2. Regla de citación (la que gobierna todo este diseño)

El dossier separa tres cosas y el sitio debe respetarlas:

| Categoría | Qué se hace en la web |
|---|---|
| **Verificado** (§ del dossier con fuente) | Se afirma, con la fuente en el spec |
| **En disputa** (fechas, listas, nombres con dos grafías) | Se escribe de la forma que no discuta: sin día exacto, sin lista de países, sin nombre duplicado |
| **No verificado** (§10 del dossier) | **No aparece en la web.** Ni como cifra, ni como «dato», ni como nota al pie |

Las tres consecuencias concretas:

1. **Desaparece «24 estados».** No está en el dossier y Venezuela tiene 23
   estados más el Distrito Capital. En su lugar, los hechos del hero son
   verificables: **5 zonas · 8 áreas de servicio · desde 1973**.
2. **Desaparece «6 áreas de servicio».** La lista real tiene ocho, con nombre
   propio; la de seis venía del sitio viejo.
3. **El lema del hero se queda**: «Glorifica al Señor Jerusalén, a tu Dios alaba, oh
   Sión» (Sal 147,12) es el lema vigente desde el ANASER 2026 (decisión de August,
   2026-12-07). Lc 5,4b («Lleva la barca mar adentro…») era el lema del ciclo
   anterior y **no aparece en la web**.

## 3. Las seis pantallas

Cada sección mide una pantalla (regla del kit), lleva un solo h2 y usa el mismo
bloque de la página: filete de 1 px, número en el acento, título, texto.

| # | Sección | id | Contenido | Fuente |
|---|---|---|---|---|
| 1 | Hero | — | Premisa «Renovación Carismática Católica · Red Nacional Venezuela», isotipo oficial con sombra, lema (Sal 147,12), lead, tres hechos | Dossier + decisión de August |
| 2 | Servicios nacionales | `#servicios` | Los cuatro servicios, textos corregidos | 2 de 4 verificados (§3.2) |
| 3 | Guía de servicio | `#guia` | La guía + las cinco orientaciones, con el momento del «orden» | Sitio viejo (sin cambios) |
| 4 | **La organización** (nueva) | `#organizacion` | La cadena de los seis niveles + quién coordina + las ocho áreas | Dossier §3.2, §3.3 y Anexo A; lista de áreas confirmada por la organización (7/12/26) |
| 5 | Zonas + recursos | `#zonas` | Cinco zonas (sin ciudades) + lo que la red publica | Dossier §3.4 |
| 6 | Cierre | `#contacto` | «Encuentra tu grupo», correo y los tres canales | Dossier §3.7 |

El nav pasa a **Servicios · Guía de servicio · Organización · Zonas** (cuatro
entradas, todas de un solo tema). Se mantiene la etiqueta de dos palabras en
«Guía de servicio», que ya está en producción: es una desviación consciente de la
regla del kit de «una sola palabra por entrada», aceptada porque el nombre de la
sección es el de la organización.

### 3.1 Pantalla 4 — La organización (nueva)

**Etiqueta:** `Organización` · **h2:** `Cómo está organizada la red`

Subtítulo (hecho verificado, dossier §3.11): la red **no tiene personalidad
jurídica propia**; trabaja bajo la autoridad de la jerarquía eclesial, y la
Coordinación Nacional se elige por dos años bajo la guía de los obispos asesores.

La cadena, seis bloques numerados en dos columnas de tres (span 6):

| Nº | Nivel | Una línea |
|---|---|---|
| 01 | Grupo de oración | La célula básica: alabar, adorar, leer la Palabra y compartir el testimonio. Puede ser parroquial o en casa. |
| 02 | Comité diocesano | Su coordinador diocesano y su asesor diocesano, que hace de enlace con el obispo. |
| 03 | Zona | Cinco zonas, cada una con su coordinador y sus circunscripciones eclesiales. |
| 04 | Comité Nacional de Servicio | Coordina la red en todo el país. Lo preside la Coordinación Nacional. |
| 05 | Consejo Nacional de Servicio | Se reúne cuatro veces al año, con el Comité y los asesores. |
| 06 | Asesores nacionales | Los obispos que guían a la Coordinación Nacional y a la red. |

Debajo, una línea de **quién es quién** con lo único verificado: «Coordinación
Nacional: **Nasyuris Hernández**, desde noviembre de 2026, elegida por dos años
bajo la guía de los obispos asesores.»

> No se nombran los asesores: el nacional cambió en 2026 y sus nombres no están
> verificados (dossier §3.5 y §10.17). Se nombran los cargos, no las personas sin
> fuente.

Debajo de eso, la banda secundaria con los **ocho nombres de área de servicio**:
Juvenil · Infantil · Medios de Comunicación · Misión Biblia y Catequesis · Familia ·
Comunidades · Social · Vocacional.

> **Corrección del 7/12/26 (confirmación de la organización).** La lista oficial
> tiene **ocho** áreas, no catorce. Lo que se había contado como áreas eran los
> nombres de la agenda nacional 2025 del dossier §3.9, que son actividades y
> programas —«Sanación y Liberación», «Diakonía», «Koinonia», «Parresía»,
> «Escuelas de Formación «Pablo»», «M.C.S.»— más un duplicado: «Comunicación» y
> «Medios de Comunicación» son la misma área. La lista de arriba es la que
> confirmó la organización y la que fija `tools/check-datos.mjs`.
>
> **Puntos abiertos (P2 y P3).** (P2) Queda cerrado por la corrección: no hay
> «Comunicación» duplicada, «M.C.S.» ni «Parresía» que desplegar. (P3) Esta banda
> es secundaria y **se puede quitar** si August prefiere solo la cadena; el número
> «8» del hero depende de ella.

### 3.2 Pantalla 5 — Zonas + recursos

**Etiqueta:** `Zonas` · **h2:** `Cinco zonas para todo el país`

Izquierda (7 columnas): los cinco nombres en grande, uno por fila, con filete —
**Los Andes · Occidente · Centro · Llanos · Oriente** — y debajo una sola frase
para el bloque (no cinco frases repetidas): «La red se organiza en cinco zonas,
cada una con su coordinador y sus circunscripciones eclesiales. En cada zona se
celebran los retiros, las asambleas y la Misión Evangelizadora que la red realiza
de forma simultánea en todo el país.»

**Sin ciudades**: las sedes documentadas (Mérida, San Felipe, Caracas, San
Carlos, Ciudad Guayana) son de misiones y retiros concretos, no sedes fijas; el
dossier confirma que alternan.

Derecha (5 columnas): `Lo que la red publica` con los cuatro recursos que ya
tenía la home (Orientaciones pastorales · Materiales formativos · Biblioteca ·
Radio RCC).

### 3.3 Pantalla 6 — Cierre con los canales reales

El cierre actual promete «escríbenos con tu ciudad» sin decir a quién ni por
dónde. Ahora:

- **h2:** `Encuentra el grupo de oración más cercano`
- **Lead:** `Escríbenos con tu ciudad y te orientamos.`
- **Acción principal (botón lleno):** `Escríbenos` → `mailto:medios@rccrnv.com`
- **Correos oficiales (línea bajo el botón):** `Medios de Comunicación:` ·
  `medios@rccrnv.com` · `rccmediosnacional@gmail.com`
- **Canales (enlaces planos, con icono):** Facebook `facebook.com/rccrnvenezuela` ·
  Instagram `@rccrnvenezuela` · YouTube `@rccrednacionalvenezuela`
- **Sin teléfono:** el 0412-7099918 del área juvenil no entra hasta que el
  cliente confirme que sigue vigente (decisión de August, 2026-12-07).

> **Corrección del 7/12/26.** El correo que el Facebook de la red publica como
> contacto **no es de la organización**: los únicos oficiales son los dos del
> Área de Medios de Comunicación. El anterior no aparece en ninguna parte de la
> web, y `tools/check-datos.mjs` falla si vuelve.

El pie cierra con: «La Renovación Carismática Católica en Venezuela: una red de
grupos de oración en cinco zonas.» (fuera «los 24 estados»).

## 4. Modelo de datos

`src/data/copy.ts` se parte en tres módulos, cada uno con una sola razón de ser:

```
src/data/red.ts          datos, servicios, zonas, areas, estructura
src/data/lema.ts         lema (texto y cita)
src/data/publicacion.ts  orientaciones, recursos, canales
```

Los tipos no se inventan: cada entrada lleva su texto y, cuando aplica, su
numeración (`n`) para el bloque numerado de la página.

```ts
// red.ts
export const datos = [
  { etiqueta: "Zonas", valor: "5" },
  { etiqueta: "Áreas de servicio", valor: "8" },
  { etiqueta: "En Venezuela desde", valor: "1973" },
];
export const servicios = [ { n, titulo, texto } ];        // 4
export const zonas = [ { n, titulo } ];                    // 5, sin ciudad
export const areas = [ { titulo } ];                       // 8
export const estructura = [ { n, titulo, texto } ];        // 6

// lema.ts
export const lema = { texto: "«Glorifica al Señor Jerusalén, a tu Dios alaba, oh Sión»", cita: "(Sal 147,12)" };
```

## 5. Reglas de diseño que se añaden (`DESIGN.md`)

1. **El vocabulario de la organización es el de la web:** red, barca, parresia,
   mar adentro, puertos seguros, Kerygma, Bautismo en el Espíritu. No se traducen
   ni se sustituyen por sinónimos.
2. **Nada que no esté verificado.** Toda cifra, nombre o fecha sale del dossier
   verificado o del sitio viejo de la propia organización, y en el spec queda
   anotada su fuente.
3. **El lema es un dato de ciclo, no un adorno:** si la organización cambia de
   lema en la ANASER, se cambia en `src/data/lema.ts` y en un solo sitio.
4. **El copy del sitio viejo no se reescribe:** las orientaciones y los recursos
   se conservan tal como estaban, porque son contenido de la propia organización.

## 6. Verificación

| Comprobación | Criterio |
|---|---|
| `node tools/run-check.js` | 0 hallazgos en 1440×900, 1024×768, 768×1024 y 390×844 |
| Altura de sección | Las 6 secciones miden una pantalla a 1440×900; en tableta y móvil crecen, nunca se solapan |
| Bloque repetido | Las 6 pantallas usan el mismo bloque (filete + número + título + texto) |
| `copy-lint` | 0 FAIL (los `═══` de los comentarios son un falso positivo conocido) |
| `astro build` | 1 página, sin avisos |
| Contraste | Ningún texto nuevo baja de 7:1 sobre su fondo; etiquetas, 4.5:1 |
| Lectura en frío | Ninguna afirmación del §10 del dossier aparece en la página |

## 7. Fuera de alcance

- Subpáginas (ANASER, historia, estructura completa, bibliotecas).
- Timeline institucional y cifras históricas.
- Los cuatro pilares y los tres valores del documento 2026 (pertenecen al ciclo
  anterior).
- Formularios, newsletter, mapa de grupos.
- Migración del contenido del sitio viejo más allá de lo listado aquí.
- Publicación: el repo `rccrnv/landing` sigue esperando permiso de escritura
  (ver §8).

## 8. Riesgos y pendientes

| # | Pendiente | Quién |
|---|---|---|
| P1 | ~~¿Los cuatro pilares siguen vigentes?~~ **Resuelto el 7/12/26**: no; la pantalla del año se retira y la home queda en seis pantallas | — |
| P2 | **Resuelto el 7/12/26:** la organización confirmó que las áreas de servicio son **ocho**: Juvenil, Infantil, Medios de Comunicación, Misión Biblia y Catequesis, Familia, Comunidades, Social y Vocacional. No hay «Comunicación» duplicada, ni «M.C.S.» ni «Parresía» que desplegar | — |
| P3 | La banda de las ocho áreas se ha implementado; se puede quitar (y con ella, el «8» del hero) | August |
| P4 | «Red de Intercesión Nacional» y «Servicio Nacional de Liberación» vienen del sitio viejo y el dossier no los verifica: se mantienen | La organización |
| P5 | La invitación de colaborador a `rccrnv/landing` sigue pendiente en la API (responde 404 al aceptarla): el repo está vacío y el build de la plataforma falla | August |
| P6 | No hay dominio institucional: el destino (`rccrnv.com` está en un hosting vacío, `rccvenezuela.com` está en venta) se decide aparte | August |
| P7 | **Resuelto el 7/12/26:** el correo que se publicaba no era de la organización. Los únicos oficiales son `medios@rccrnv.com` y `rccmediosnacional@gmail.com`, los del Área de Medios de Comunicación; el anterior no aparece en ningún sitio | — |
| P8 | **Resuelto el 7/12/26:** el texto secundario se queda en 6.22:1 (`--muted`). August acepta el valor: es el color secundario del kit y el que ya usa toda la página, incluidos los bloques que estaban en producción. Los títulos y las etiquetas sí van en el acento (10.58:1) | — |
