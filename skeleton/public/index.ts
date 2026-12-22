import { Application, HttpKernel } from 'larabun';
import '../routes/web';
import { Kernel } from '#app/http/kernel';

const app = new Application();
app.singleton(HttpKernel, (app) => new Kernel(app));

const elysia = await app.make(HttpKernel).createServer();
elysia.listen(5173);

console.log('http://127.0.0.1:5173');
