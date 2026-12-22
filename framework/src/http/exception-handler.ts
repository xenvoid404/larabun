import { Application } from '../foundation/application';
import { HttpException } from './exceptions';
import { HttpRequest } from './http-request';

const PHRASES: Record<number, string> = {
  400: 'Bad Request',
  401: 'Unauthorized',
  403: 'Forbidden',
  404: 'Not Found',
  405: 'Method Not Allowed',
  409: 'Conflict',
  419: 'Page Expired',
  422: 'Unprocessable Content',
  429: 'Too Many Requests',
  500: 'Server Error',
};

export class ExceptionHandler {
  constructor(protected readonly app: Application) {}

  report(error: unknown): void {
    if (!(error instanceof HttpException)) console.error(error);
  }
  render(error: unknown, request?: HttpRequest | Request): Response {
    const status = error instanceof HttpException ? error.status : 500;
    const headers = error instanceof HttpException ? error.headers : {};
    const raw = request instanceof HttpRequest ? request.raw : request;

    let message = PHRASES[status] ?? 'Error';
    if (error instanceof HttpException && error.message) message = error.message;
    else if (status === 500 && error instanceof HttpException) message = error.message;

    if (raw && HttpRequest.wantsJson(raw)) return Response.json({ message }, { status, headers });

    const html = [
      '<!doctype html>',
      '<meta charset="utf-8">',
      `<title>${status} ${Bun.escapeHTML(PHRASES[status] ?? 'Error')}</title>`,
      `<h1>${status}</h1>`,
      `<p>${Bun.escapeHTML(message)}</p>`,
    ].join('\n');
    return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', ...headers } });
  }
}
