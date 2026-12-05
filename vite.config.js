import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" lets the built files work from any folder or subdomain
export default defineConfig({
  plugins: [react()],
  base: "./",
});
