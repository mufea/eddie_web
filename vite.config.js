import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        studios: resolve(__dirname, "studios.html"),
        models: resolve(__dirname, "models.html"),
        pricing: resolve(__dirname, "pricing.html"),
      },
    },
  },
});
