import { defineConfig } from "tsdown";

export default defineConfig({
  // One entry per public subpath. Name the key after the subpath it becomes in `exports`.
  entry: { index: "src/index.ts" },
  format: "esm",
  dts: true,
  exports: {
    // To ship a CLI: add its entry above (with a `#!/usr/bin/env node` first line), set `bin` by hand in
    // package.json as "dist/<entry>.mjs" with no leading "./", keep `bin: false` here, and drop the entry
    // from `exports` with `customExports`. Otherwise tsdown names the command after the package and writes
    // a path npm rewrites on publish.
    bin: false,
  },
  publint: true,
  attw: { profile: "esm-only", level: "error" },
});
