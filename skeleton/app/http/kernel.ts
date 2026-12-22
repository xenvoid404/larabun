import { HttpKernel, type MiddlewareLike } from 'larabun';

import { trace } from '#app/http/middleware/trace';

export class Kernel extends HttpKernel {
  protected override middleware: MiddlewareLike[] = [trace('global')];
}
