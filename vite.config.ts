/// <reference types="vite/client" />
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { resolve } from "path"
import dts from "vite-plugin-dts"

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ["src"], tsconfigPath: "./tsconfig.app.json",
      exclude: ["src/**/*.stories.tsx", "src/**/*.test.tsx", "src/**/__tests__/**"],
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "GlassUI",
      formats: ["es", "umd"],
      fileName: (format) => `index.${format === "es" ? "js" : "umd.cjs"}`,
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "style.css") {
            return "styles.css"
          }
          return assetInfo.name || "assets/[name][extname]"
        },
      },
    },
  },
})
