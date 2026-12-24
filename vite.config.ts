/// <reference types="vitest/config" />

import react from '@vitejs/plugin-react'
import svgr from "vite-plugin-svgr";
import path from 'path'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/shared/config/test/setupTests.ts"],
    // include: ["src/**/*.{test.spec}.{ts,tsx}"],
    // exclude: ["e2e/**", "node_modules/**", "dist/**"],
    env: {
        VITE_API_URL: "http://localhost:3000",
    },
  },
});
