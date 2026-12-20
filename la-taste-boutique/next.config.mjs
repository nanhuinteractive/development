import { createRequire } from "node:module";
import { resolve, dirname } from "node:path";

// Resolve either a standalone install or the workspace's shared dependencies.
const require = createRequire(import.meta.url);
const root = resolve(dirname(require.resolve("next/package.json")), "../..");
const previewBase = process.env.NEXT_PUBLIC_LA_TASTE_BASE || "";

/** @type {import('next').NextConfig} */
const config = {
  ...(previewBase && { output: "export", basePath: previewBase }),
  devIndicators: false,
  turbopack: { root },
  outputFileTracingRoot: root,
};

export default config;
