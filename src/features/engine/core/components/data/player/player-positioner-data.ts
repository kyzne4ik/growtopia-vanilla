import { Component } from "~features/engine/core/base/ECS";

type RangeType = "pickup" | "attack" | "build";

export class PlayerPositionerData extends Component {
  constructor(
    public pickupRange: number,
    public attackRange: number,
    public buildRange: number,
  ) {
    super();
  }

  canReach(type: RangeType, distance: number) {
    switch (type) {
      case "pickup":
        return distance <= this.pickupRange;
      case "attack":
        return distance <= this.attackRange;
      case "build":
        return distance <= this.buildRange;
    }
  }
}
