import { resolve } from "node:path";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  build: {
    // Multi-page app: five real entry pages (no router — each app manages
    // its screens internally). Without this, `vite build` only builds
    // index.html.
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        workspace: resolve(__dirname, "workspace.html"),
        "workspace-integrated": resolve(__dirname, "workspace-integrated.html"),
        storefront: resolve(__dirname, "storefront.html"),
        documentation: resolve(__dirname, "documentation.html"),
      },
    },
  },
  plugins: [
    vue({
      // Keep template asset URLs (assets/*.png) as-is — they resolve at
      // runtime relative to the page URL, matching the original .dc.html.
      template: { transformAssetUrls: false },
    }),
  ],
  optimizeDeps: {
    // The Vue entry pages (index.html is the landing and the dev-server
    // root). The reference pages (landing-app.html, documentation-app.html)
    // are deliberately excluded.
    entries: [
      "index.html",
      "workspace.html",
      "workspace-integrated.html",
      "storefront.html",
      "documentation.html",
    ],
  },
});
