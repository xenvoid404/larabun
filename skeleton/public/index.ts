import { Application, HttpKernel } from 'larabun';
import '../routes/web';
import { Greeter } from '#app/services/greeter';

const app = new Application();
app.singleton(Greeter, () => new Greeter());

const elysia = await app.make(HttpKernel).createServer();
elysia.listen(5173);

console.log('http://127.0.0.1:5173');
