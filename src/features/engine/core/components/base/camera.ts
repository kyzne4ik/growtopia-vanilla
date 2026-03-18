import { Component } from "~features/engine/core/base/ECS";

export class Camera extends Component {
  public x: number;
  public y: number;

  constructor(x: number, y: number) {
    super();
    this.x = x;
    this.y = y;
  }
}
