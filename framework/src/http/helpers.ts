import { HttpException } from './exceptions';

export function redirect(to: string, status: number = 302): Response {
  return new Response(null, { status, headers: { Location: to } });
}

export function abort(status: number, message: string = '', headers: Record<string, string> = {}): never {
  throw new HttpException(status, message, headers);
}
