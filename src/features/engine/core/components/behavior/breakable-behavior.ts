import { Component } from "~features/engine/core/base/ECS";

export class BreakableBehavior extends Component {
  constructor(
    public breakTime?: number,
    public toolType?: string, // "pickaxe", "axe", "shovel"
  ) {
    super();
  }
}
