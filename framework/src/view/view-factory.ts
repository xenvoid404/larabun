export interface ViewOptions {
  views: Record<string, unknown>;
  template: string;
}

export class ViewFactory {
  constructor(private readonly options: ViewOptions) {}

  has(name: string): boolean {
    return name in this.options.views;
  }

  async render(name: string, props: Record<string, unknown> = {}, status: number = 200): Promise<Response> {
    const component = this.options.views[name];
    if (!component) throw new Error(`Views [${name}] tidak terdfatar`);

    const { render } = await import('svelte/server');
    const { head, body } = render(component as any, { props });

    const html = this.options.template
      .replace('%larabun.head%', () => head)
      .replace('%larabun.body%', () => `<div id="app">${body}</div>`);

    return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset="utf-8"' } });
  }
}
