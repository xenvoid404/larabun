import { abort, redirect, Route } from 'larabun';

import { HelloController } from '#app/http/controllers/hello.controller';

Route.get('/hello', [HelloController, 'index']);
Route.get('/hello/:name', [HelloController, 'show']);

Route.get('/forbidden', () => abort(403));
Route.get('/gone', () => abort(404, 'Post tidak ada.'));
Route.get('/boom', () => {
  throw new Error('rahasia');
});
Route.get('/go', () => redirect('/hello'));
Route.get('/broken', [HelloController, 'nope' as any]);
