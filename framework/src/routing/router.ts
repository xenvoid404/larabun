import { Application } from '../foundation/application';
import type { FormRequestClass } from '../http/form-request';
import { HttpRequest } from '../http/http-request';
import type { MiddlewareLike } from '../http/middleware';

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
  readonly stack: MiddlewareLike[] = [];
  formRequest?: FormRequestClass;
  routeName?: string;

  constructor(
    readonly methods: string[],
    readonly uri: string,
    readonly action: StoredAction,
  ) {}

  name(name: string): this {
    this.routeName = name;
    return this;
  }
  middleware(...middleware: MiddlewareLike[]): this {
    this.stack.push(...middleware);
    return this;
  }
  request(formRequest: FormRequestClass): this {
    this.formRequest = formRequest;
    return this;
  }
}

interface GroupOptions {
  prefix?: string;
  middleware?: MiddlewareLike[];
}

const joinPath = (...parts: string[]) => '/' + parts.join('/').split('/').filter(Boolean).join('/');

export class PendingGroup {
  private options: GroupOptions = {};

  constructor(private readonly router: Router) {}

  prefix(prefix: string): this {
    this.options.prefix = joinPath(this.options.prefix ?? '', prefix);
    return this;
  }
  middleware(...middleware: MiddlewareLike[]): this {
    this.options.middleware = [...(this.options.middleware ?? []), ...middleware];
    return this;
  }
  group(callback: () => void): void {
    this.router.group(this.options, callback);
  }
}

export class Router {
  readonly routes: RouteDefinition[] = [];
  private readonly groups: GroupOptions[] = [];

  add(methods: string[], uri: string, action: StoredAction): RouteDefinition {
    const prefix = this.groups.map((g) => g.prefix ?? '').join('/');
    const route = new RouteDefinition(methods, joinPath(prefix, uri), action);
    route.stack.push(...this.groups.flatMap((g) => g.middleware ?? []));
    this.routes.push(route);
    return route;
  }

  get<C extends ControllerClass>(uri: string, action: Action<C>) {
    return this.add(['GET'], uri, action as StoredAction);
  }
  post<C extends ControllerClass>(uri: string, action: Action<C>) {
    return this.add(['POST'], uri, action as StoredAction);
  }

  group(options: GroupOptions, callback: () => void): void {
    this.groups.push(options);
    try {
      callback();
    } finally {
      this.groups.pop();
    }
  }
  prefix(prefix: string): PendingGroup {
    return new PendingGroup(this).prefix(prefix);
  }
  middleware(...middleware: MiddlewareLike[]): PendingGroup {
    return new PendingGroup(this).middleware(...middleware);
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
