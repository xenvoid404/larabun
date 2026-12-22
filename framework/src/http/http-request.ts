export class HttpRequest {
  constructor(
    readonly raw: Request,
    readonly params: Record<string, string> = {},
    readonly query: Record<string, unknown> = {},
    protected readonly body: Record<string, unknown> = {},
  ) {}

  static wantsJson(raw: Request): boolean {
    const { pathname } = new URL(raw.url);
    const accept = raw.headers.get('accept') ?? '';
    return (
      pathname === '/api' ||
      pathname.startsWith('/api') ||
      accept.includes('json') ||
      (raw.headers.get('content-type') ?? '').includes('json') ||
      raw.headers.get('x-requested-with') === 'XMLHttpRequest'
    );
  }

  get method(): string {
    return this.raw.method.toUpperCase();
  }
  get url(): URL {
    return new URL(this.raw.url);
  }
  get path(): string {
    return this.url.pathname;
  }

  header(name: string, fallback?: string): string | undefined {
    return this.raw.headers.get(name) ?? fallback;
  }
  param(name: string, fallback?: string): string | undefined {
    return this.params[name] ?? fallback;
  }
  input<T = unknown>(key: string, fallback?: T): T {
    const value = key in this.body ? this.body[key] : this.query[key];
    return (value === undefined ? fallback : value) as T;
  }
  all(): Record<string, unknown> {
    return { ...this.query, ...this.body };
  }
  only(...keys: string[]): Record<string, unknown> {
    const all = this.all();
    return Object.fromEntries(keys.filter((k) => k in all).map((k) => [k, all[k]]));
  }
  except(...keys: string[]): Record<string, unknown> {
    return Object.fromEntries(Object.entries(this.all()).filter(([k]) => !keys.includes(k)));
  }
  has(key: string): boolean {
    return key in this.all();
  }
  expectsJson(): boolean {
    return HttpRequest.wantsJson(this.raw);
  }
}
