import { FormRequest } from 'larabun';
import { z } from 'zod';

export class StorePostRequest extends FormRequest {
  rules() {
    return z.object({
      title: z.string().min(3).max(120),
      body: z.string().min(1),
    });
  }
}
