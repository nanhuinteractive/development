// Builds an isolated static review. The full Next.js source and server APIs stay intact.
import { cp, mkdir, rm, writeFile, symlink } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
const root = process.cwd();
const staging = resolve(root, '.preview');
await rm(staging, {recursive:true, force:true});
await mkdir(staging, {recursive:true});
for (const path of ['app','components','lib','types','content','public','package.json','tsconfig.json','postcss.config.mjs','next-env.d.ts']) {
  await cp(join(root,path), join(staging,path), {recursive:true});
}
await rm(join(staging,'app/api'), {recursive:true,force:true});
await symlink(join(root,'node_modules'), join(staging,'node_modules'), 'dir');
await writeFile(join(staging,'next.config.ts'), `import type { NextConfig } from 'next';\nconst config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true }, turbopack: { root: ${JSON.stringify(root)} } };\nexport default config;\n`);
const result = spawnSync(process.execPath,[join(root,'node_modules/next/dist/bin/next'),'build'], {cwd:staging,env:{...process.env,NEXT_TELEMETRY_DISABLED:'1'},stdio:'inherit'});
if (result.status !== 0) process.exit(result.status || 1);
await rm(join(root,'out'), {recursive:true,force:true});
await cp(join(staging,'out'),join(root,'out'),{recursive:true});
console.log('Static review exported to out/. Backend routes remain in the full Next.js project.');
