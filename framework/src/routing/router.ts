import { HttpRequest } from '../http/http-request';
import { toResponse } from '../http/response';

export type Handler = (request: HttpRequest) => unknown;

export class RouteDefinition {
  constructor(
    readonly methods: string[],
    readonly uri: string,
    readonly action: Handler,
  ) {}
}

export class Router {
  readonly routes: RouteDefinition[] = [];

  add(methods: string[], uri: string, action: Handler): RouteDefinition {
    const route = new RouteDefinition(methods, uri, action);
    this.routes.push(route);
    return route;
  }

  get(uri: string, action: Handler) {
    return this.add(['GET'], uri, action);
  }
  post(uri: string, action: Handler) {
    return this.add(['POST'], uri, action);
  }

  mount(elysia: any) {
    for (const route of this.routes) {
      for (const method of route.methods) {
        elysia.route(method, route.uri, async (ctx: any) => {
          const body = ctx.body !== null && typeof ctx.body === 'object' ? ctx.body : {};
          const request = new HttpRequest(ctx.request, ctx.params, ctx.query, body);
          return toResponse(await route.action(request));
        });
      }
    }
  }
}

export const router = new Router();
export const Route = router;
