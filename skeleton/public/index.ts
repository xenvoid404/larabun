import { Application, HttpKernel, ViewFactory } from 'larabun';
import '../routes/web';
import { Kernel } from '#app/http/kernel';

import template from '../resources/views/app.html' with { type: 'text' };
import welcome from '../resources/views/welcome.svelte';

const app = new Application();
app.singleton(HttpKernel, (app) => new Kernel(app));
app.instance(ViewFactory, new ViewFactory({ views: { welcome }, template }));
const elysia = await app.make(HttpKernel).createServer();
elysia.listen(5173);

console.log('http://127.0.0.1:5173');
