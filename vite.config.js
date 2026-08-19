import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [
    vue({
      // Keep template asset URLs (assets/*.png) as-is — they resolve at
      // runtime relative to the page URL, matching the original .dc.html.
      template: { transformAssetUrls: false },
    }),
  ],
  optimizeDeps: {
    // Only the Vue entry — keeps the dep scanner away from the .dc.html
    // prototype pages and uploads/*.html that share this project root.
    entries: ["index.html"],
  },
});
