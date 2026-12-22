export class HttpException extends Error {
  constructor(
    readonly status: number,
    message = '',
    readonly headers: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'HttpException';
  }
}

export class ValidationException extends HttpException {
  constructor(readonly errors: Record<string, string[]>) {
    super(422, 'Data permintaan tidak valid');
    this.name = 'ValidationException';
  }
}
