import { defineConfig } from "astro/config";

export default defineConfig({
  // El dominio canónico de la organización (confirmado el 7/12/26). El sitio se
  // sirve en la raíz de rccrnv.com, así que no lleva `base`: todo el build usa
  // rutas relativas y funciona tal cual en ese hosting.
  site: "https://rccrnv.com",
  server: { port: 4322, strictPort: true },
});
