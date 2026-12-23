import { Application, HttpKernel } from 'larabun';
import '../routes/web';
import { Kernel } from '#app/http/kernel';

import { manifest } from '../.larabun/manifest';

const app = new Application(process.cwd());
app.singleton(HttpKernel, (app) => new Kernel(app));
app.loadManifest(manifest);
await app.make(HttpKernel).listen(5173);
