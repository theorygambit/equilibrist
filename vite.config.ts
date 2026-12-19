import { copyFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * BASE_PATH is "/" for a user site and "/<repo>/" for a project site. The deploy workflow passes it from
 * actions/configure-pages, so for this repo (theorygambit.github.io/equilibrist) it becomes "/equilibrist/".
 * Locally the fallback is the same, so a local build behaves exactly like the deployed one.
 */
const raw = process.env.BASE_PATH ?? "/equilibrist/";
const trimmed = raw.replace(/^\/+|\/+$/g, "");
const base = trimmed ? `/${trimmed}/` : "/";

export default defineConfig({
  plugins: [
    react(),
    {
      // GitHub Pages serves 404.html for unknown paths. Making it a copy of index.html is what lets clean links
      // such as /equilibrist/read/ch04-p07 open the app directly.
      name: "spa-404-fallback",
      apply: "build",
      closeBundle() {
        copyFileSync("dist/index.html", "dist/404.html");
      },
    },
  ],
  base,
  build: { target: "es2023", sourcemap: false },
});
