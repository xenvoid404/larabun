import { Route } from 'larabun';

Route.get('/text', () => 'halo');
Route.get('/json', () => ({ success: true, data: [1, 2, 3] }));
Route.get('/created', () => new Response(null, { status: 201 }));
Route.get('/nothing', () => null);
Route.get('/redirect', () => new Response(null, { status: 302, headers: { Location: '/text' } }));
Route.post('/echo', ({ body }) => body);
