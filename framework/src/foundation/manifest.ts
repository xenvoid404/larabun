export interface Manifest {
  views: Record<string, unknown>;
  scripts: Record<string, string>;
  assets: Record<string, string>;
  template: string;
}
