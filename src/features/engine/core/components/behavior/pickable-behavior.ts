import { Component } from "~features/engine/core/base/ECS";

export class PickableBehavior extends Component {
  constructor(
    public autoPickup?: boolean,
    public pickupDelay?: number,
  ) {
    super();
  }
}
