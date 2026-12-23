import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serve em subpasta — base relativa funciona nos dois.
// public/igrejas.json (base de igrejas do Cadastro de Ensaio) é copiado
// para docs/igrejas.json e buscado sob demanda, fora do bundle JS.
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: { outDir: "docs", emptyOutDir: true },
});
