import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
// @ts-expect-error tailwindcss plugin is not typed
import tailwindcss from "@tailwindcss/vite";
import arcmoonStatic from "./vite-plugin-arcmoon";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    arcmoonStatic(),
    react(),
    tailwindcss(),
  ],
  server: {
    host: true,
  },
  optimizeDeps: {
    exclude: ["quickjs-emscripten", "arcmoon"],
    esbuildOptions: {
      target: "esnext",
    },
  },
  build: {
    target: "esnext",
    sourcemap: true,
  },
});
