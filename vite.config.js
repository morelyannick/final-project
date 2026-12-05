import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig(({ command, mode }) => ({
  base: command === "build" || mode === "production" ? "/final-project/" : "/",
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL("./index.html", import.meta.url)),
        apiDocs: fileURLToPath(new URL("./api-docs.html", import.meta.url)),
      },
    },
  },
  server: {
    proxy: {
      "/api/countries": {
        target: "https://api.restcountries.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/countries/, ""),
      },
    },
  },
}));
