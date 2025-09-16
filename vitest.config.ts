/// <reference types="vitest" />
import { defineConfig } from "vite";

export default defineConfig({
  test: {
    globals: true,
    environment: "node",
    include: [
      "lib/**/*.{test,spec}.{ts,tsx,js,jsx}",   // ✅ include lib tests
      "src/**/*.{test,spec}.{ts,tsx,js,jsx}",   // ✅ also allow src tests
    ],
  },
});
