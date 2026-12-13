import { defineConfig } from "tsdown"

export default defineConfig({
  entry: { cli: "src/index.ts" },
  format: "esm",
  dts: false,
  clean: true,
  platform: "node",
  target: "node22",
  banner: { js: "#!/usr/bin/env node" },
})
