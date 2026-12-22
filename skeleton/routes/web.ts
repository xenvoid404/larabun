import { Route } from 'larabun';

Route.get('/text', () => 'halo');
Route.get('/json', () => ({ success: true, data: [1, 2, 3] }));
Route.get('/created', () => new Response(null, { status: 201 }));
Route.get('/nothing', () => null);
Route.get('/redirect', () => new Response(null, { status: 302, headers: { Location: '/text' } }));

Route.get('/posts/:id', (req) => ({ id: req.param('id') }));
Route.get('/search', (req) => ({ q: req.input('q', 'kosong') }));
Route.get('/whoami', (req) => ({
  method: req.method,
  path: req.path,
  agent: req.header('user-agent'),
  json: req.expectsJson(),
}));
Route.post('/form', (req) => ({
  all: req.all(),
  only: req.only('a'),
  except: req.except('a'),
  hasB: req.has('b'),
}));
