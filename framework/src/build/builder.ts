import { existsSync } from 'node:fs';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

import { buildClient } from './client-builder';
import { sveltePlugin } from './svelte-plugin';

const posix = (p: string) => p.split(sep).join('/');
export const viewName = (file: string) =>
  file
    .replace(/\.svelte$/, '')
    .split('/')
    .join('.');

export class Builder {
  readonly larabunDir: string;
  readonly distDir: string;

  constructor(readonly root: string) {
    this.larabunDir = join(root, '.larabun');
    this.distDir = join(this.larabunDir, 'dist');
  }

  async build(options: { dev?: boolean } = {}): Promise<string> {
    const dev = options.dev ?? false;
    await mkdir(this.larabunDir, { recursive: true });

    const viewFiles = await this.scan('resources/views', '**/*.svelte');
    const views = Object.fromEntries(viewFiles.map((f) => [viewName(f), join(this.root, 'resources/views', f)]));
    const { scripts, assets } = await buildClient({ root: this.root, views, dev });

    await this.writeManifest(viewFiles, scripts, assets);
    return this.buildServer(dev);
  }

  private async scan(dir: string, pattern: string): Promise<string[]> {
    const cwd = join(this.root, dir);
    if (!existsSync(cwd)) return [];
    const found: string[] = [];
    for await (const file of new Bun.Glob(pattern).scan({ cwd })) found.push(posix(file));
    return found.sort();
  }

  private async writeManifest(viewFiles: string[], scripts: Record<string, string>, assets: Record<string, string>) {
    const template = join(this.root, 'resources/views/app.html');
    if (!existsSync(template)) throw new Error('resources/views/app.html tidak ada');

    const rel = (abs: string) => {
      const path = posix(relative(this.larabunDir, abs));
      return path.startsWith('.') ? path : `./${path}`;
    };
    const entries = (pairs: [string, string][]) =>
      pairs.map(([key, value]) => `    ${JSON.stringify(key)}: ${value},`).join('\n');

    const assetUrls = Object.keys(assets).sort();
    const lines: string[] = [`import type { Manifest } from "larabun";`];

    viewFiles.forEach((f, i) => lines.push(`import view_${i} from "${rel(join(this.root, 'resources/views', f))}";`));
    lines.push(`import template from "${rel(template)}" with { type: "text" };`);
    assetUrls.forEach((url, i) => lines.push(`import asset_${i} from "${rel(assets[url]!)}" with { type: "file" };`));

    lines.push(
      ``,
      `export const manifest: Manifest = {`,
      `  views: {`,
      entries(viewFiles.map((f, i) => [viewName(f), `view_${i}`])),
      `  },`,
      `  scripts: ${JSON.stringify(scripts, null, 2).replace(/\n/g, '\n  ')},`,
      `  assets: {`,
      entries(assetUrls.map((url, i) => [url, `asset_${i}`])),
      `  },`,
      `  template,`,
      `};`,
      ``,
    );

    await writeFile(join(this.larabunDir, 'manifest.ts'), lines.join('\n'));
  }

  private async buildServer(dev: boolean): Promise<string> {
    const entry = join(this.root, 'public/index.ts');
    if (!existsSync(entry)) throw new Error('public/index.ts tidak ada');
    await rm(this.distDir, { recursive: true, force: true });

    const result = await Bun.build({
      entrypoints: [entry],
      target: 'bun',
      outdir: this.distDir,
      naming: '[name].[ext]',
      minify: !dev,
      plugins: [sveltePlugin('server')],
    });
    if (!result.success) {
      throw new Error(['Server build failed:', ...result.logs.map((l) => `  ${l.message}`)].join('\n'));
    }
    return join(this.distDir, 'index.js');
  }
}
