import { Application } from '../foundation/application';
import { HttpRequest } from '../http/http-request';
import { toResponse } from '../http/response';

export type Handler = (request: HttpRequest) => unknown;
export type ControllerClass = abstract new (app: Application) => object;
export type Action<C extends ControllerClass = ControllerClass> = Handler | [C, keyof InstanceType<C> & string];
type StoredAction = Handler | [ControllerClass, string];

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

  mount(elysia: any, app: Application) {
    for (const route of this.routes) {
      for (const method of route.methods) {
        elysia.route(method, route.uri, async (ctx: any) => {
          const body = ctx.body !== null && typeof ctx.body === 'object' ? ctx.body : {};
          const request = new HttpRequest(ctx.request, ctx.params, ctx.query, body);
          return toResponse(await this.run(route, request, app));
        });
      }
    }
  }

  private async run(route: RouteDefinition, request: HttpRequest, app: Application) {
    const { action } = route;
    if (typeof action === 'function') return action(request);

    const [ControllerClass, method] = action;
    const controller = app.make(ControllerClass) as Record<string, unknown>;
    const fn = controller[method];
    if (typeof fn !== 'function') throw new Error(`${ControllerClass.name}@${method} tidak ditemukan`);
    return fn.call(controller, request);
  }
}

export const router = new Router();
export const Route = router;
