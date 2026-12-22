import { type HttpRequest, Middleware, type Next } from 'larabun';

export class AddTag extends Middleware {
  async handle(request: HttpRequest, next: Next) {
    const response = await next(request);
    response.headers.set('X-Tag', 'dari-AddTag');
    return response;
  }
}
