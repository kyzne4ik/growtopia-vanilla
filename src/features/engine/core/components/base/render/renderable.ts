import { Component } from "~features/engine/core/base/ECS";

export class Renderable extends Component {
  constructor(
    public sprite: string,
    public width: number,
    public height: number,
  ) {
    super();
  }
}
