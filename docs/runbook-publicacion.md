# Publicar en rccrnv.com

> El dominio `rccrnv.com` **es de la organización** (confirmado el 7/12/26: es
> el dominio de su correo oficial, `medios@rccrnv.com`). El hosting ya está
> pagado y responde, pero sirve la página de vacío por defecto de cPanel:
> esto es lo que falta para llenarlo.
>
> El repo `rccrnv/landing` es la fuente; el hosting es solo donde se sube el
> resultado.

## Qué se sube

El build es estático: **`dist/` es la página entera**. En el hosting se sube
**el contenido** de `dist/` (sus archivos y carpetas), no la carpeta `dist`
misma. Todo sale con rutas relativas, así que funciona en la raíz del dominio
sin tocar nada.

Antes de subir, `dist/` trae:

```
index.html          la home
_astro/             el CSS y el JS compilados (una hoja y un script)
brand/              los logos que usa, la fuente Montserrat y la capa de marca
assets/             el kit de diseño (los fondos que se usan)
tools/              el arnés de layout (herramienta de desarrollo)
```

`tools/layout-harness.js` es una herramienta de desarrollo: no hace falta
publicarlo. Si se quiere, se borra del `dist/` antes de subir.

## Pasos

### 1. Construir

```bash
cd ~/Dev/personal/RCC/rccrnv-web
export npm_config_cache="$PWD/.npm-cache"   # el sandbox no deja escribir en ~/.npm
npx astro build
```

Queda en `dist/`.

### 2. Revisar (las cuatro puertas)

Ninguna se salta: una puerta en rojo no se sube.

```bash
node tools/check-datos.mjs                        # el contenido contra el dossier
npx astro build                                   # el build (ya está arriba)
# el arnés de layout, con el dev server en marcha:
npm run dev
```

El arnés (`tools/layout-harness.js`) se corre **en el navegador**: carga la
página en un `iframe` del tamaño exacto de cada medida y mide sobre el DOM
real. Chrome headless no arranca en este sandbox, así que hay que abrirlo a
mano o con Playwright (`--single-process`). Salida esperada: `findings: []` en
1440×900, 1024×768, 768×1024 y 390×844.

### 3. Subir

El hosting es **cPanel con LiteSpeed, detrás de Cloudflare**. El destino es la
raíz del sitio, `public_html`.

Se puede por cualquiera de estas vías, con los datos que dé el hosting:

| Vía | Qué se necesita |
|---|---|
| **Administrador de archivos de cPanel** | Entrar al panel y subir el ZIP de `dist/` a `public_html`, descomprimirlo allí |
| **FTP** | Host, usuario y contraseña; subir el contenido de `dist/` a `public_html` (FileZilla o `lftp`) |
| **SSH/rsync** | Acceso SSH y `rsync`; es la vía que permite repetir el despliegue sin intervention |

Cloudflare está **proxando** el dominio, así que el origen (el hosting) es el
destino real de la subida y no hay que tocar el DNS. Después de subir, si la
página sigue mostrando la de vacío, es la **caché de Cloudflare**: se purga
desde el panel de Cloudflare.

### 4. Comprobar

- `https://rccrnv.com` → 200 y la home real (no la de vacío).
- El logo se ve (si sale el trocito de imagen rota, es la ruta de `/brand/`).
- La tipografía es Montserrat y no la del sistema (si sale la otra, falta
  `/brand/Montserrat-Variable.ttf`).
- Los enlaces del pie abren: el `mailto:` de medios y los tres canales.
- `https://rccrnv.com` y `https://www.rccrnv.com` devuelven lo mismo.

## Credenciales

**Faltan.** El acceso al hosting de `rccrnv.com` (FTP o cPanel) no está en el
gestor de credenciales de este proyecto, y el vault nunca guarda claves: solo
dice que están en el gestor.

Lo que hay que pedir:

- [ ] Host y puerto de FTP (o URL del panel de cPanel)
- [ ] Usuario y contraseña (o la clave de SSH)
- [ ] Confirmar que la raíz del sitio es `public_html`

En cuanto estén, la publicación es una subida de `dist/` y nada más.

## Si el destino llegara a ser GitHub Pages

`rccrnv/landing` es público, así que Pages funciona en el plan Free (Pages en
repos privados necesita un plan de pago). En ese caso el sitio saldría en
`rccrnv.github.io/landing/` y **no** en la raíz: habría que añadir
`base: "/landing"` a `astro.config.mjs` y un workflow de despliegue. Como el
dominio es de la organización, la opción natural es el hosting.
