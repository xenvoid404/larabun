import { Route } from 'larabun';

Route.get('/a', () => 'halo');
Route.post('/b', ({ body }) => body);
