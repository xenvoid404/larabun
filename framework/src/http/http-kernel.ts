import { Application } from '../foundation/application';
import { type RouteContext, RouteDefinition, Router, router as defaultRouter } from '../routing/router';
import { ExceptionHandler } from './exception-handler';
import { HttpException } from './exceptions';
import { HttpRequest } from './http-request';

export class HttpKernel {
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

  async handle(route: RouteDefinition, ctx: RouteContext): Promise<Response> {
    const handler = this.app.make(ExceptionHandler);
    let request: HttpRequest | undefined;
    try {
      request = this.makeRequest(ctx);
      return await this.toResponse(await this.dispatch(route, request));
    } catch (err) {
      handler.report(err);
      return handler.render(err, request ?? ctx.request);
    }
  }

  async toResponse(result: unknown): Promise<Response> {
    if (result instanceof Response) return result;
    if (result === null || result === undefined) return new Response(null, { status: 204 });
    if (typeof result === 'string') {
      return new Response(result, {
        headers: { 'Content-Type': 'text/html; charset=utf-8' },
      });
    }
    if (typeof result === 'object') return Response.json(result);
    return new Response(String(result));
  }
  protected makeRequest(ctx: RouteContext): HttpRequest {
    const body = ctx.body !== null && typeof ctx.body === 'object' ? (ctx.body as Record<string, unknown>) : {};
    return new HttpRequest(ctx.request, ctx.params ?? {}, ctx.query ?? {}, body);
  }
  private async dispatch(route: RouteDefinition, request: HttpRequest): Promise<unknown> {
    const { action } = route;
    if (typeof action === 'function') return action(request);

    const [ControllerClass, method] = action;
    const controller = this.app.make(ControllerClass) as Record<string, unknown>;
    const fn = controller[method];
    if (typeof fn !== 'function') throw new Error(`${ControllerClass.name}@${method} tidak ditemukan`);
    return fn.call(controller, request);
  }
}
