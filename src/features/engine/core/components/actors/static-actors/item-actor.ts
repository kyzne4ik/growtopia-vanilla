import { Component } from "~features/engine/core/base/ECS";

type ItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export class ItemActor extends Component {
  constructor(
    public readonly itemType: string, // "consumable", "block", "tool"
    public readonly rarity: ItemRarity,
  ) {
    super();
  }
}
