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
