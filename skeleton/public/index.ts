import { Application, buildClient, HttpKernel, ViewFactory } from 'larabun';
import '../routes/web';
import { join } from 'node:path';

import { Kernel } from '#app/http/kernel';

import template from '../resources/views/app.html' with { type: 'text' };
import Welcome from '../resources/views/pages/welcome.svelte';

const root = join(import.meta.dir, '..');

const app = new Application(root);
app.singleton(HttpKernel, (app) => new Kernel(app));

const { scripts, assets } = await buildClient({
  root,
  views: { 'pages.welcome': join(root, 'resources/views/pages/welcome.svelte') },
});
Object.assign(app.assets, assets);
app.instance(ViewFactory, new ViewFactory({ views: { 'pages.welcome': Welcome }, template, scripts }));

await app.make(HttpKernel).listen(5173);
