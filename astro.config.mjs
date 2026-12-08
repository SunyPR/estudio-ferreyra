// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Sitio estático. Tailwind entra como plugin de Vite.
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },
});
