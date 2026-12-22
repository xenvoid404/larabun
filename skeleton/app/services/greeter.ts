export class Greeter {
  private count = 0;

  greet(name: string) {
    return `halo ${name} #${++this.count}`;
  }
}
