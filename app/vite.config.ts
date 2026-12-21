import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Le studio est servi à la racine par le serveur local (serveur/serveur.mjs).
// En développement, l'API et les vidéos viennent de ce serveur lancé seul (port 4402).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 4401, proxy: { "/api": "http://localhost:4402", "/media": "http://localhost:4402", "/videos": "http://localhost:4402" } },
});
