import { Controller } from 'larabun';

import type { StorePostRequest } from '#app/http/requests/store-post.request';

export class PostController extends Controller {
  store(request: StorePostRequest) {
    return { saved: request.validated() };
  }
}
