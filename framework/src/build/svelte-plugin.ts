import type { BunPlugin } from 'bun';
import { compile, compileModule } from 'svelte/compiler';

export function sveltePlugin(generate: 'client' | 'server', dev: boolean = false): BunPlugin {
  return {
    name: 'larabun-svelte',
    setup(build) {
      build.onLoad({ filter: /\.svelte$/ }, async ({ path }) => {
        const source = await Bun.file(path).text();
        const { js } = compile(source, { filename: path, generate, dev, css: 'injected' });
        return { contents: js.code, loader: 'js' };
      });
      build.onLoad({ filter: /\.svelte\.(js|ts)$/ }, async ({ path }) => {
        let source = await Bun.file(path).text();
        if (path.endsWith('.ts')) source = new Bun.Transpiler({ loader: 'ts' }).transformSync(source);
        const { js } = compileModule(source, { filename: path, generate, dev });
        return { contents: js.code, loader: 'js' };
      });
    },
  };
}
