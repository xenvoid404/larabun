import { Route } from 'larabun';

import { HelloController } from '#app/http/controllers/hello.controller';

Route.get('/hello', [HelloController, 'index']);
Route.get('/hello/:name', [HelloController, 'show']);
Route.get('/broken', [HelloController, 'nope' as any]);
