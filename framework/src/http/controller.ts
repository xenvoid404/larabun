import { Application } from '../foundation/application';

export abstract class Controller {
  constructor(protected readonly app: Application) {}
}
