import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import portfolio from "./src/data/portfolio.json" with { type: "json" };

export default defineConfig({
  base: "./",
  plugins: [
    react(),
    {
      name: "portfolio-metadata",
      transformIndexHtml() {
        return [
          { tag: "title", children: `${portfolio.profile.name} — ${portfolio.profile.profession}` },
          { tag: "meta", attrs: { name: "description", content: portfolio.profile.metaDescription } },
        ];
      },
    },
  ],
});
