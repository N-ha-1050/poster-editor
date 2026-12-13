import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import { defaultClientConditions, type UserConfig } from "vite"

const monacoEsmDir = resolve(
  dirname(fileURLToPath(import.meta.resolve("monaco-editor"))),
  "..",
)

export default {
  base: "/",
  resolve: {
    conditions: ["@n-ha-1050/poster-editor-source", ...defaultClientConditions],
    alias: {
      "monaco-editor/esm": monacoEsmDir,
    },
  },
  optimizeDeps: {
    exclude: ["monaco-editor"],
  },
} satisfies UserConfig
