export class ViewResult {
  constructor(
    readonly name: string,
    readonly props: Record<string, unknown> = {},
    readonly status: number = 200,
  ) {}

  withStatus(status: number): ViewResult {
    return new ViewResult(this.name, this.props, status);
  }
}

export function view(name: string, props: Record<string, unknown> = {}): ViewResult {
  return new ViewResult(name, props);
}
