import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 5173,

    proxy: {
      "/auth": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/products": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/cart": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/orders": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/categories": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/users": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      },

      "/addresses": {
        target: "http://localhost:8080",
        changeOrigin: true,
        secure: false
      }
    }
  }
});