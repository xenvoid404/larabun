import { Application } from '../foundation/application';
import { HttpRequest } from './http-request';

export type Next = (request: HttpRequest) => Promise<Response>;
export type MiddlewareFn = (request: HttpRequest, next: Next) => unknown;

export abstract class Middleware {
  constructor(protected readonly app: Application) {}
  abstract handle(request: HttpRequest, next: Next): unknown;
}

export type MiddlewareClass = new (app: Application) => Middleware;
export type MiddlewareLike = MiddlewareClass | MiddlewareFn;

export function isMiddlewareClass(value: MiddlewareLike): value is MiddlewareClass {
  return typeof value === 'function' && typeof (value as any).prototype?.handle === 'function';
}
