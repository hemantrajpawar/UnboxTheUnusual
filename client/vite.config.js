
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],

    define: {
      "import.meta.env.EMAILJS_SERVICE_ID": JSON.stringify(env.EMAILJS_SERVICE_ID ?? ""),
      "import.meta.env.EMAILJS_TEMPLATE_ID": JSON.stringify(env.EMAILJS_TEMPLATE_ID ?? ""),
      "import.meta.env.EMAILJS_PUBLIC_KEY": JSON.stringify(env.EMAILJS_PUBLIC_KEY ?? ""),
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
