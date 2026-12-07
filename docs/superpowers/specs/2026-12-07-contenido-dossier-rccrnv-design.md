# Diseño: el contenido del dossier en la home de RCCRNV

- **Fecha:** 2026-12-07
- **Estado:** aprobado por August (mapa de 7 pantallas) · pendiente su revisión de este documento
- **Alcance:** solo la home (`/`). Sin subpáginas.
- **Fuente de contenido:** `~/Dev/Obsidian/August/03 Recursos/Renovación Carismática Católica en Venezuela - Dossier.md` y sus anexos A y B.

---

## 1. Por qué

La home actual se montó con el copy del sitio viejo de la organización. El dossier
(compilado hoy) trae el contenido que faltaba: la estructura real de la red, las
cinco zonas, las catorce áreas, los cuatro pilares del año, los tres valores y los
canales oficiales. La web es además el **primer sitio institucional** de la
organización: hasta hoy ningún dominio institucional resolvía (dossier §7).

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
   verificables: **5 zonas · 14 áreas de servicio · desde 1973**.
2. **Desaparece «6 áreas de servicio».** La lista real tiene catorce, con nombre
   propio; la de seis venía del sitio viejo.
3. **El lema del hero se queda**: «Glorifica al Señor Jerusalén, a tu Dios alaba, oh
   Sión» (Sal 147,12) es el lema vigente desde el ANASER 2026 (decisión de August,
   2026-12-07). Lc 5,4b («Lleva la barca mar adentro…») era el lema del ciclo
   anterior y **no aparece en la web**.

## 3. Las siete pantallas

Cada sección mide una pantalla (regla del kit), lleva un solo h2 y usa el mismo
bloque de la página: filete de 1 px, número en el acento, título, texto.

| # | Sección | id | Contenido | Fuente |
|---|---|---|---|---|
| 1 | Hero | — | Premisa «Renovación Carismática Católica · Red Nacional Venezuela», isotipo oficial con sombra, lema (Sal 147,12), lead, tres hechos | Dossier + decisión de August |
| 2 | Servicios nacionales | `#servicios` | Los cuatro servicios, textos corregidos | 2 de 4 verificados (§3.2) |
| 3 | Guía de servicio | `#guia` | La guía + las cinco orientaciones, con el momento del «orden» | Sitio viejo (sin cambios) |
| 4 | **El año** (nueva) | `#anio` | Cuatro pilares con su meta + tres valores con su «por qué ahora» | *RCC RNV 2026 — Misión, Visión y Valores* (§3.8) |
| 5 | **La organización** (nueva) | `#organizacion` | La cadena de los seis niveles + quién coordina + las catorce áreas | Dossier §3.2, §3.3, §3.9 y Anexo A |
| 6 | Zonas + recursos | `#zonas` | Cinco zonas (sin ciudades) + lo que la red publica | Dossier §3.4 |
| 7 | Cierre | `#contacto` | «Encuentra tu grupo», correo y los tres canales | Dossier §3.7 |

El nav pasa a **Servicios · Guía de servicio · Año 2026 · Organización · Zonas**
(cinco entradas, todas de un solo tema). Se mantiene la etiqueta de dos palabras
en «Guía de servicio», que ya está en producción: es una desviación consciente de
la regla del kit de «una sola palabra por entrada», aceptada porque el nombre de
la sección es el de la organización.

### 3.1 Pantalla 4 — El año (nueva)

**Etiqueta:** `Año 2026` · **h2:** `Los cuatro pilares de la red`

Bloque izquierdo (7 columnas), los cuatro pilares con su meta literal:

| Nº | Pilar | Meta |
|---|---|---|
| 01 | Reparar la red | «Una red sin agujeros donde la unidad sea nuestra mayor fuerza» |
| 02 | Consolidar la barca | «Una RCC RNV firme que no se hunda con el peso de las nuevas conversiones y el crecimiento de los que ya están» |
| 03 | Aprender a pescar | «Servidores competentes, creativos y ungidos que saben dónde y cómo lanzar la red» |
| 04 | Lanzar la red | «Una pesca milagrosa que sea reconocida como verdadero "milagro del Señor", y llene las barcas» |

Bloque derecho (5 columnas), los tres valores con su «por qué ahora»:

| Valor | Por qué ahora |
|---|---|
| Reconciliación | «Porque una red rota pierde los peces» |
| Unidad | «Porque una barca dividida se hunde bajo la presión de las olas» |
| Renovación | «Porque para pescar hay que "Aprender a Pescar", y en el 2026 necesitamos mentes y corazones renovados» |

Encabezado de la banda derecha: `Los valores del año`.

> **Punto abierto (P1).** Estos cuatro pilares son del documento «RCC RNV 2026»,
> cuyo lema es Lc 5,4b; el lema del hero cambió en el ANASER 2026 (noviembre).
> August debe confirmar que los pilares siguen vigentes; si no, la pantalla 4 se
> retira y la home vuelve a seis pantallas. No se cambia el copy por cuenta propia.

### 3.2 Pantalla 5 — La organización (nueva)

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
| 04 | Comité Nacional de Servicio | Coordina la red; lo preside la Coordinación Nacional. |
| 05 | Consejo Nacional de Servicio | Se reúne cuatro veces al año, con el Comité y los asesores. |
| 06 | Asesores nacionales | Los obispos que guían a la Coordinación Nacional y a la red. |

Debajo, una línea de **quién es quién** con lo único verificado: «Coordinación
Nacional: **Nasyuris Hernández**, desde noviembre de 2026, elegida por dos años
bajo la guía de los obispos asesores.» (No se nombran los asesores: el de 2026
cambió y sus nombres no están verificados — dossier §3.5 y §10.17.)

Debajo de eso, la banda secundaria con los **catorce nombres de área de servicio**:
Juvenil · Familia · Comunidades · Comunicación · Social · Vocacional · Infantil ·
MBC (Escuelas de Formación «Pablo») · Sanación y Liberación · M.C.S. · Diakonía ·
Koinonia · Medios de Comunicación · Parresía.

> **Puntos abiertos (P2 y P3).** (P2) La lista oficial trae «Comunicación» y
> «Medios de Comunicación» por separado y la sigla «M.C.S.» sin desplegar: se
> muestran tal cual, con nota en el spec, no se fusionan ni se inventan. (P3) Esta
> banda es secundaria y **se puede quitar** si August prefiere solo la cadena; el
> número «14» del hero depende de ella.

### 3.3 Pantalla 6 — Zonas + recursos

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

### 3.4 Pantalla 7 — Cierre con los canales reales

El cierre actual promete «escríbenos con tu ciudad» sin decir a quién ni por
dónde. Ahora:

- **h2:** `Encuentra el grupo de oración más cercano`
- **Lead:** `Escríbenos con tu ciudad y te orientamos.`
- **Acción principal (botón lleno):** `Escríbenos` → `mailto:rcc.envenezuela@gmail.com`
- **Canales (enlaces planos, con icono):** Facebook `facebook.com/rccrnvenezuela` ·
  Instagram `@rccrnvenezuela` · YouTube `@rccrednacionalvenezuela`
- **Sin teléfono:** el 0412-7099918 del área juvenil no entra hasta que el
  cliente confirme que sigue vigente (decisión de August, 2026-12-07).

El pie cierra con: «La Renovación Carismática Católica en Venezuela: una red de
grupos de oración en cinco zonas.» (fuera «los 24 estados»).

## 4. Modelo de datos

`src/data/copy.ts` se parte en tres módulos, cada uno con una sola razón de ser:

```
src/data/red.ts          datos, servicios, zonas, areas, estructura
src/data/ano.ts          lema, pilares, valores
src/data/publicacion.ts  orientaciones, recursos, canales
```

Los tipos no se inventan: cada entrada lleva su texto y, cuando aplica, su
numeración (`n`) para el bloque numerado de la página.

```ts
// red.ts
export const datos = [
  { etiqueta: "Zonas", valor: "5" },
  { etiqueta: "Áreas de servicio", valor: "14" },
  { etiqueta: "En Venezuela desde", valor: "1973" },
];
export const servicios = [ { n, titulo, texto } ];        // 4
export const zonas = [ { n, titulo } ];                    // 5, sin ciudad
export const areas = [ { titulo } ];                       // 14
export const estructura = [ { n, titulo, texto } ];        // 6
```

## 5. Reglas de diseño que se añaden (`DESIGN.md`)

1. **El vocabulario de la organización es el de la web:** red, barca, parresia,
   mar adentro, puertos seguros, Kerygma, Bautismo en el Espíritu. No se traducen
   ni se sustituyen por sinónimos.
2. **Nada que no esté verificado.** Toda cifra, nombre o fecha sale del dossier
   verificado o del sitio viejo de la propia organización, y en el spec queda
   anotada su fuente.
3. **El lema del hero es un dato de ciclo, no un adorno:** si la organización
   cambia de lema en la ANASER, se cambia en `src/data/ano.ts` y en un solo sitio.
4. **Las palabras del año van literales.** Los pilares y los valores se citan
   textualmente del documento de la organización; el copy de la web no los
   reescribe.

## 6. Verificación

| Comprobación | Criterio |
|---|---|
| `node tools/run-check.js` | 0 hallazgos en 1440×900, 1024×768, 768×1024 y 390×844 |
| Altura de sección | Las 7 secciones miden una pantalla a 1440×900; en tableta y móvil crecen, nunca se solapan |
| Bloque repetido | Las 7 pantallas usan el mismo bloque (filete + número + título + texto) |
| `copy-lint` | 0 FAIL (los `═══` de los comentarios son un falso positivo conocido) |
| `astro build` | 1 página, sin avisos |
| Contraste | Ningún texto nuevo baja de 7:1 sobre su fondo; etiquetas, 4.5:1 |
| Lectura en frío | Ninguna afirmación del §10 del dossier aparece en la página |

## 7. Fuera de alcance

- Subpáginas (ANASER, historia, estructura completa, bibliotecas).
- Timeline institucional y cifras históricas.
- Formularios, newsletter, mapa de grupos.
- Migración del contenido del sitio viejo más allá de lo listado aquí.
- Publicación: el repo `rccrnv/landing` sigue esperando permiso de escritura
  (ver §8).

## 8. Riesgos y pendientes

| # | Pendiente | Quién |
|---|---|---|
| P1 | ¿Los cuatro pilares siguen vigentes tras el ANASER 2026? Si no, se retira la pantalla 4 | August / la organización |
| P2 | «Comunicación» y «Medios de Comunicación» figuran por separado; «M.C.S.» no está desplegada. Se muestran tal cual hasta que la organización lo aclare | La organización |
| P3 | La banda de las catorce áreas es secundaria y puede quitarse (y con ella, el «14» del hero) | August |
| P4 | «Red de Intercesión Nacional» y «Servicio Nacional de Liberación» vienen del sitio viejo; el dossier no los verifica. Se mantienen y se marcan | La organización |
| P5 | El repositorio `rccrnv/landing` está vacío porque falta permiso de escritura para `faugustdev`; el build de la plataforma falla mientras tanto | August |
| P6 | No hay dominio institucional: el destino (`rccrnv.com` está en un hosting vacío, `rccvenezuela.com` está en venta) se decide aparte | August |
