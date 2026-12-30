import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { tmpdir } from "node:os";
import { join } from "node:path";

export default defineConfig(({ command }) => ({
  cacheDir: command === "serve" ? join(tmpdir(), "king-virtuous-web-vite-cache") : undefined,
  server: {
    port: 3000,
    strictPort: true,
  },
  plugins: [
    vinext(),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
}));
