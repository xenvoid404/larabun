import { Application } from '../foundation/application';
import { HttpRequest } from '../http/http-request';

export type Handler = (request: HttpRequest) => unknown;
export type ControllerClass = abstract new (app: Application) => object;
export type Action<C extends ControllerClass = ControllerClass> = Handler | [C, keyof InstanceType<C> & string];
type StoredAction = Handler | [ControllerClass, string];

export interface RouteContext {
  request: Request;
  params?: Record<string, string>;
  query?: Record<string, unknown>;
  body?: unknown;
}

export class RouteDefinition {
  constructor(
    readonly methods: string[],
    readonly uri: string,
    readonly action: StoredAction,
  ) {}
}

export class Router {
  readonly routes: RouteDefinition[] = [];

  add(methods: string[], uri: string, action: StoredAction): RouteDefinition {
    const route = new RouteDefinition(methods, uri, action);
    this.routes.push(route);
    return route;
  }

  get<C extends ControllerClass>(uri: string, action: Action<C>) {
    return this.add(['GET'], uri, action as StoredAction);
  }
  post<C extends ControllerClass>(uri: string, action: Action<C>) {
    return this.add(['POST'], uri, action as StoredAction);
  }

  mount(elysia: any, run: (route: RouteDefinition, ctx: RouteContext) => Promise<Response>) {
    for (const route of this.routes) {
      for (const method of route.methods) {
        elysia.route(method, route.uri, async (ctx: RouteContext) => run(route, ctx));
      }
    }
  }
}

export const router = new Router();
export const Route = router;
