import { Controller, type HttpRequest } from 'larabun';

import { Greeter } from '#app/services/greeter';

export class HelloController extends Controller {
  index() {
    return 'halo dari controller';
  }
  show(request: HttpRequest) {
    return this.app.make(Greeter).greet(request.param('name') ?? 'tamu');
  }
}
