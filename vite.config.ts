import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  base: "/",
  plugins: [],

  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx"],
    alias: {
      "~app": resolve(__dirname, "src/app/"),
      "~shared": resolve(__dirname, "src/shared"),
      "~pages": resolve(__dirname, "src/pages"),
      "~widgets": resolve(__dirname, "src/widgets"),
      "~features": resolve(__dirname, "src/features"),
      "~entities": resolve(__dirname, "src/entities"),
      "~assets": resolve(__dirname, "assets"),
    },
  },
  publicDir: "public",
  server: {
    port: 3000,
    open: true,
    cors: true,
  },
  optimizeDeps: {
    include: [],
  },
  assetsInclude: [
    "**/*.png",
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.gif",
    "**/*.svg",
    "**/*.webp",
  ],
});
