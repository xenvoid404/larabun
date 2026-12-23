import { isAbsolute, join } from 'node:path';

import { Application } from '../foundation/application';
import { type RouteContext, RouteDefinition, Router, router as defaultRouter } from '../routing/router';
import { ViewFactory } from '../view/view-factory';
import { ViewResult } from '../view/view-result';
import { ExceptionHandler } from './exception-handler';
import { HttpException } from './exceptions';
import { FormRequest } from './form-request';
import { HttpRequest } from './http-request';
import { isMiddlewareClass, type MiddlewareLike, type Next } from './middleware';

const MIME: Record<string, string> = {
  js: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8',
};

export class HttpKernel {
  protected middleware: MiddlewareLike[] = [];

  constructor(
    readonly app: Application,
    readonly router: Router = defaultRouter,
  ) {}

  async createServer() {
    const { Elysia } = await import('elysia');
    const elysia = new Elysia();
    const handler = this.app.make(ExceptionHandler);

    elysia.onError(({ code, error, request }) => {
      if (code === 'NOT_FOUND') return handler.render(new HttpException(404), request);
      if (code === 'PARSE') return handler.render(new HttpException(400, 'Invalid request body'), request);
      handler.report(error);
      return handler.render(error, request);
    });

    this.router.mount(elysia, (route, ctx) => this.handle(route, ctx));
    return elysia;
  }

  async listen(port = 5173, hostname = '127.0.0.1'): Promise<void> {
    const elysia = await this.createServer();
    Bun.serve({ port, hostname, fetch: (request) => this.fetch(request, elysia) });
    console.log(`http://127.0.0.1:${port}`);
  }
  async fetch(request: Request, elysia: { handle(request: Request): Promise<Response> }): Promise<Response> {
    const { pathname } = new URL(request.url);
    const file = this.app.assets[pathname];

    if (file && (request.method === 'GET' || request.method === 'HEAD')) {
      const path = isAbsolute(file) ? file : join(import.meta.dir, file);
      const type = MIME[pathname.split('.').pop() ?? ''];
      return new Response(Bun.file(path), {
        headers: { ...(type ? { 'Content-Type': type } : {}), 'Cache-Control': 'no-cache' },
      });
    }
    return elysia.handle(request);
  }

  async handle(route: RouteDefinition, ctx: RouteContext): Promise<Response> {
    const handler = this.app.make(ExceptionHandler);
    let request: HttpRequest | undefined;
    try {
      request = this.makeRequest(route, ctx);
      return await this.pipeline(request, route);
    } catch (err) {
      handler.report(err);
      return handler.render(err, request ?? ctx.request);
    }
  }

  async toResponse(result: unknown): Promise<Response> {
    if (result instanceof Response) return result;
    if (result instanceof ViewResult)
      return this.app.make(ViewFactory).render(result.name, result.props, result.status);
    if (result === null || result === undefined) return new Response(null, { status: 204 });
    if (typeof result === 'string') {
      return new Response(result, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
    if (typeof result === 'object') return Response.json(result);
    return new Response(String(result));
  }
  protected makeRequest(route: RouteDefinition, ctx: RouteContext): HttpRequest {
    const RequestClass = route.formRequest ?? HttpRequest;
    const body = ctx.body !== null && typeof ctx.body === 'object' ? (ctx.body as Record<string, unknown>) : {};
    return new RequestClass(ctx.request, ctx.params ?? {}, ctx.query ?? {}, body);
  }
  protected pipeline(request: HttpRequest, route: RouteDefinition): Promise<Response> {
    const destination: Next = async (req) => this.toResponse(await this.dispatch(route, req));
    const stack = [...this.middleware, ...route.stack];

    const run = stack.reduceRight<Next>(
      (next, middleware) => async (req) => this.toResponse(await this.callMiddleware(middleware, req, next)),
      destination,
    );
    return run(request);
  }
  protected callMiddleware(middleware: MiddlewareLike, request: HttpRequest, next: Next): unknown {
    return isMiddlewareClass(middleware) ? this.app.make(middleware).handle(request, next) : middleware(request, next);
  }
  private async dispatch(route: RouteDefinition, request: HttpRequest): Promise<unknown> {
    if (request instanceof FormRequest) await request.validate();

    const { action } = route;
    if (typeof action === 'function') return action(request);

    const [ControllerClass, method] = action;
    const controller = this.app.make(ControllerClass) as Record<string, unknown>;
    const fn = controller[method];
    if (typeof fn !== 'function') throw new Error(`${ControllerClass.name}@${method} tidak ditemukan`);
    return fn.call(controller, request);
  }
}
