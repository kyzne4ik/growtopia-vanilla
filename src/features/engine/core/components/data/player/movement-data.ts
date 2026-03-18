import { Component } from "~features/engine/core/base/ECS";

export class MovementData extends Component {
  constructor(
    public left: boolean = false,
    public right: boolean = false,
    public jump: boolean = false,
  ) {
    super();
  }

  isMoving() {
    return this.jump || this.left || this.right;
  }

  reset() {
    this.left = false;
    this.right = false;
    this.jump = false;
  }
}
