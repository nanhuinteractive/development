import { execFileSync } from "node:child_process";
import { cpSync, copyFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const project = new URL("../la-taste-boutique/", import.meta.url);
const output = new URL("out/", project);
const target = new URL("../public/latasteboutique/", import.meta.url);

// Keep the boutique's own Next runtime, fonts and styles separate from the agency.
execFileSync(process.execPath, [require.resolve("next/dist/bin/next"), "build", "--webpack"], {
  cwd: fileURLToPath(project),
  env: { ...process.env, NEXT_PUBLIC_LA_TASTE_BASE: "/latasteboutique" },
  stdio: "inherit",
});

rmSync(target, { recursive: true, force: true });
cpSync(output, target, { recursive: true });
// With no trailing slash the client can request /latasteboutique.txt on the way home.
copyFileSync(new URL("index.txt", output), new URL("../latasteboutique.txt", target));
