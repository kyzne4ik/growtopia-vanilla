import { Component } from "~features/engine/core/base/ECS";

export class GroundedData extends Component {
  constructor(public isGrounded: boolean) {
    super();
  }
}
