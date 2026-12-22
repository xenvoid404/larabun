import { abort, redirect, Route, view } from 'larabun';

import { HelloController } from '#app/http/controllers/hello.controller';
import { PostController } from '#app/http/controllers/post.controller';
import { AddTag } from '#app/http/middleware/add-tag';
import { trace } from '#app/http/middleware/trace';
import { StorePostRequest } from '#app/http/requests/store-post.request';

Route.get('/hello', [HelloController, 'index']);
Route.get('/hello/:name', [HelloController, 'show']);

Route.get('/forbidden', () => abort(403));
Route.get('/gone', () => abort(404, 'Post tidak ada.'));
Route.get('/boom', () => {
  throw new Error('rahasia');
});
Route.get('/go', () => redirect('/hello'));
Route.get('/broken', [HelloController, 'nope' as any]);

Route.prefix('/api')
  .middleware(trace('group'))
  .group(() => {
    Route.get('/ping', () => {
      console.log('  (action)');
      return { pong: true };
    }).middleware(trace('route'));
  });

Route.get('/tagged', () => 'tagged').middleware(AddTag);

Route.get('/private', () => {
  console.log('  (action tidak boleh tercetak)');
  return 'rahasia';
}).middleware(() => new Response('blocked', { status: 403 }));

Route.post('/posts', [PostController, 'store']).request(StorePostRequest);

Route.get('/', () =>
  view('pages.welcome', {
    appName: 'Larabun',
    items: ['satu', 'dua', 'tiga'],
    note: '<b>tidak boleh tebal</b>',
  }),
);
Route.get('/missing-view', () => view('TidakAda'));
