import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/api/countries": {
        target: "https://api.restcountries.com",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/countries/, ""),
      },
    },
  },
});
