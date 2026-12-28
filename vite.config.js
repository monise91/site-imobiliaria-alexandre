import { cpSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { execSync } from "node:child_process";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "copiar-crm",
      closeBundle() {
        const destino = resolve("dist/crm");
        cpSync(resolve("crm"), destino, {
          recursive: true,
          filter(origem) {
            return !origem.endsWith("config.php");
          }
        });
        const config = resolve("crm/config.php");
        if (existsSync(config)) cpSync(config, resolve(destino, "config.php"));
        execSync("node scripts/gerar-sitemap.mjs", { cwd: resolve("."), stdio: "inherit" });
        execSync("node scripts/injetar-agent-ready.mjs", { cwd: resolve("."), stdio: "inherit" });
      }
    }
  ],
  build: {
    outDir: "dist"
  }
});
