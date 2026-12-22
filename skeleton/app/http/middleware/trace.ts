import type { MiddlewareFn } from 'larabun';

export const trace =
  (label: string): MiddlewareFn =>
  async (request, next) => {
    console.log(`> ${label}`);
    const response = await next(request);
    console.log(`< ${label}`);
    return response;
  };
