import { Elysia } from 'elysia';
import { router } from 'larabun';
import '../routes/web';

const app = new Elysia();
router.mount(app);
app.listen(5173);

console.log('http://127.0.0.1:5173');
