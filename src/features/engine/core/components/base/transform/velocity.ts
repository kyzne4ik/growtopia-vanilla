import { Component } from "~features/engine/core/base/ECS";

export class Velocity extends Component {
  public vx: number = 0;
  public vy: number = 0;

  constructor() {
    super();
  }
}
