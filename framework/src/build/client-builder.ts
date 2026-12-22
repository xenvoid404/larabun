import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join, relative, resolve, sep } from 'node:path';

import { sveltePlugin } from './svelte-plugin';

const posix = (p: string) => p.split(sep).join('/');

export interface ClientBuildOptions {
  root: string;
  views: Record<string, string>;
  dev?: boolean;
}

export interface ClientBuildResult {
  scripts: Record<string, string>;
  assets: Record<string, string>;
}

export async function buildClient({ root, views, dev = true }: ClientBuildOptions): Promise<ClientBuildResult> {
  const clientDir = join(root, '.larabun/client');
  const outDir = join(root, '.larabun/public/build');
  await rm(clientDir, { recursive: true, force: true });
  await rm(outDir, { recursive: true, force: true });
  await mkdir(clientDir, { recursive: true });
  await mkdir(outDir, { recursive: true });

  const entrypoints: string[] = [];
  const scripts: Record<string, string> = {};

  for (const [name, file] of Object.entries(views)) {
    const entry = join(clientDir, `${name}.ts`);
    const target = posix(relative(clientDir, file));
    await writeFile(
      entry,
      [
        `import { hydrate } from "svelte";`,
        `import Page from "${target}";`,
        ``,
        `const target = document.getElementById("app")!;`,
        `const props = JSON.parse(document.getElementById("__larabun_props__")?.textContent ?? "{}");`,
        `hydrate(Page, { target, props });`,
        ``,
      ].join('\n'),
    );
    entrypoints.push(entry);
    scripts[name] = `/build/${name}.js`;
  }

  if (!entrypoints.length) return { scripts, assets: {} };

  const result = await Bun.build({
    entrypoints,
    outdir: outDir,
    target: 'browser',
    format: 'esm',
    splitting: true,
    minify: !dev,
    naming: { entry: '[name].[ext]', chunk: 'chunks/[name]-[hash].[ext]' },
    define: { 'Bun.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production') },
    plugins: [sveltePlugin('client')],
  });
  if (!result.success) {
    throw new Error(['Build client gagal:', ...result.logs.map((l) => `  ${l.message}`)].join('\n'));
  }

  const assets: Record<string, string> = {};
  for (const output of result.outputs) {
    const file = resolve(output.path);
    assets[`/build/${posix(relative(outDir, file))}`] = file;
  }
  return { scripts, assets };
}
