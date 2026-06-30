import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project oldal: az assetek a /bsz2-tanulo/ útvonal alól töltődnek.
export default defineConfig({
  base: "/bsz2-tanulo/",
  plugins: [react()],
  server: { port: 5173 },
});
