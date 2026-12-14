import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/* Peer dependencies stay out of the bundle so each app ships one copy of React, MUI and Lucide. */
const EXTERNAL = /^(react|react-dom|@mui\/[^/]+|@emotion\/[^/]+|lucide-react)(\/.*)?$/;

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "src/index.js",
      formats: ["es"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: (id) => EXTERNAL.test(id),
    },
    sourcemap: true,
  },
});
