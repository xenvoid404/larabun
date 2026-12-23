import { ViewFactory } from '../view/view-factory';
import type { Manifest } from './manifest';

export type Token<T = any> = string | symbol | (abstract new (...args: any[]) => T);
type Factory<T> = (app: Application) => T;

export class Application {
  private static current?: Application;

  private readonly bindings = new Map<Token, { factory: Factory<unknown>; shared: boolean }>();
  private readonly resolved = new Map<Token, unknown>();

  readonly assets: Record<string, string> = {};

  manifest?: Manifest;

  constructor(readonly basePath: string = process.cwd()) {
    this.instance(Application, this);
  }

  static getInstance(): Application {
    if (!Application.current) throw new Error('Aplikasi belum dibuat.');
    return Application.current;
  }

  instance<T>(token: Token<T>, value: T): this {
    this.resolved.set(token, value);
    return this;
  }
  singleton<T>(token: Token<T>, factory: Factory<T>): this {
    this.bindings.set(token, { factory, shared: true });
    this.resolved.delete(token);
    return this;
  }
  make<T>(token: Token<T>): T {
    if (this.resolved.has(token)) return this.resolved.get(token) as T;

    const binding = this.bindings.get(token);
    let value: T;
    if (binding) {
      value = binding.factory(this) as T;
      if (binding.shared) this.resolved.set(token, value);
    } else if (typeof token === 'function') {
      value = new (token as unknown as new (app: Application) => T)(this);
    } else {
      throw new Error(`Tidak ada binding terdaftar untuk [${String(token)}]`);
    }
    return value;
  }

  loadManifest(manifest: Manifest): this {
    this.manifest = manifest;
    Object.assign(this.assets, manifest.assets);
    this.instance(
      ViewFactory,
      new ViewFactory({ views: manifest.views, template: manifest.template, scripts: manifest.scripts }),
    );
    return this;
  }
}
