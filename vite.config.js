import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  base: '/cs300-react-capstone/',
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test-setup.js"
  }
});