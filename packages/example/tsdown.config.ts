import { defineConfig } from "tsdown";

export default defineConfig({
  // One entry per public subpath, each listed by hand under `exports` in package.json (`types` first, `default` last).
  entry: { index: "src/index.ts" },
  format: "esm",
  dts: true,
  // package.json `exports` is written by hand, not generated. To ship a CLI: add its entry above (with a
  // `#!/usr/bin/env node` first line) and set `bin` in package.json as "dist/<entry>.mjs" with no leading "./",
  // which npm would rewrite on publish.
  exports: false,
  publint: true,
  attw: { profile: "esm-only", level: "error" },
});
