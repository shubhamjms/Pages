import { defineConfig } from "vite";
import { generateContent } from "./scripts/generate-content.mjs";

export default defineConfig({
  base: "/Pages/",
  server: {
    watch: {
      ignored: ["**/public/**", "**/dist/**", "**/*.png", "**/labs/**/obj/**", "**/labs/**/bin/**"],
    },
  },
  plugins: [
    {
      name: "fieldnotes-content",
      buildStart() {
        generateContent();
      },
      configureServer(server) {
        let timer;

        server.watcher.add(["content/**/*", "templates/blogs/*.html"]);
        server.watcher.on("all", (_event, changedPath) => {
          const normalized = changedPath.replaceAll("\\", "/");
          if (normalized.includes("/public/") || normalized.includes("/dist/") || normalized.endsWith(".png")) return;
          if (!normalized.includes("/content/") && !normalized.includes("/templates/")) return;

          clearTimeout(timer);
          timer = setTimeout(() => {
            try {
              generateContent();
              server.ws.send({ type: "full-reload" });
            } catch (error) {
              server.config.logger.error(error);
            }
          }, 150);
        });
      },
    },
  ],
});