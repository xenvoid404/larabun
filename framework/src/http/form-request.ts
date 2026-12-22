import { z } from 'zod';

import { HttpException, ValidationException } from './exceptions';
import { HttpRequest } from './http-request';

export abstract class FormRequest<S extends z.ZodType = z.ZodType> extends HttpRequest {
  private data?: z.output<S>;
  abstract rules(): S;
  authorize(): boolean | Promise<boolean> {
    return true;
  }
  async validate(): Promise<void> {
    if (!(await this.authorize())) throw new HttpException(403, 'Akses ditolak');

    const result = await this.rules().safeParseAsync(this.all());
    if (!result.success) {
      const errors: Record<string, string[]> = {};
      for (const issue of result.error.issues) {
        const key = issue.path.map(String).join('.') || '_';
        (errors[key] ??= []).push(issue.message);
      }
      throw new ValidationException(errors);
    }
    this.data = result.data as z.output<S>;
  }
  validated(): z.output<S> {
    if (this.data === undefined) throw new Error('Request belum divalidasi');
    return this.data;
  }
}

export type FormRequestClass = new (...args: ConstructorParameters<typeof HttpRequest>) => FormRequest<any>;
