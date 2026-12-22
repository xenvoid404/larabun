import { toResponse } from '../http/response';

export type Handler = (ctx: any) => unknown;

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
        elysia.route(method, route.uri, async (ctx: any) => toResponse(await route.action(ctx)));
      }
    }
  }
}

export const router = new Router();
export const Route = router;
