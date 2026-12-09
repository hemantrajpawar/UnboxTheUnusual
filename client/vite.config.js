
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],

    envPrefix: [],

    define: {
      "import.meta.env.API_BASE_URL": JSON.stringify(command === "build" ? env.API_BASE_URL ?? "" : ""),
      "import.meta.env.SERVICE_ID": JSON.stringify(env.SERVICE_ID ?? ""),
      "import.meta.env.TEMPLATE_ID": JSON.stringify(env.TEMPLATE_ID ?? ""),
      "import.meta.env.PUBLIC_KEY": JSON.stringify(env.PUBLIC_KEY ?? ""),
    },

    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },

    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        "/api": {
          target: env.API_BASE_URL || "http://127.0.0.1:5000",
          changeOrigin: true,
        },
      },
    },

    preview: {
      port: 4173,
      proxy: {
        "/api": {
          target: env.API_BASE_URL || "http://127.0.0.1:5000",
          changeOrigin: true,
        },
      },
    },
  };
});
