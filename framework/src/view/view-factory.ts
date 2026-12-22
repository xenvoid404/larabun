export interface ViewOptions {
  views: Record<string, unknown>;
  template: string;
  scripts?: Record<string, string>;
}

export function safeJson(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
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
    const script = this.options.scripts?.[name];

    const html = this.options.template
      .replace('%larabun.head%', () => head)
      .replace('%larabun.body%', () =>
        [
          `<div id="app">${body}</div>`,
          `<script type="application/json" id="__larabun_props__">${safeJson(props)}</script>`,
          script ? `<script type="module" src="${script}"></script>` : '',
        ].join('\n'),
      );

    return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset="utf-8"' } });
  }
}
