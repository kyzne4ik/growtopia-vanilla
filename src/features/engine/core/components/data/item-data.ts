import { Component } from "~features/engine/core/base/ECS";

/*
 * Item: Представляет данные предмета в мире (будет использоваться с pickable-system и block-system).
 * Типы предметов: {
 *  "clothes" {
 *    "headwear",
 *    "bodywear",
 *    "footwear"
 *  },
 *  "blocks" {
 *    "background-blocks" : [
 *      "cave",
 *      "plate"
 *    ],
 *    "foreground-blocks" : [
 *      "dirt",
 *      "sand",
 *      "brick"
 *    ]
 *  },
 *  "consumables" {
 *    "food",
 *    "drinks"
 *  }
 * }
 */

export class ItemData extends Component {
  constructor(
    public readonly itemId: string, // 'item_dirt' | 'item_sand' | 'item_brick' | 'item_food' | 'item_drink'
    public quantity: number,
    public maxStack: number,
    public displayName: string,
    public itemType: string, // "block", "consumable", "tool"
    public metaData?: Record<string, any>,
  ) {
    super();
  }

  get isEmpty(): boolean {
    return this.quantity <= 0;
  }

  get isFullStack(): boolean {
    return this.quantity >= this.maxStack;
  }

  canStackWith(other: ItemData): boolean {
    return (
      this.itemId === other.itemId &&
      this.quantity + other.quantity <= this.maxStack
    );
  }

  merge(other: ItemData): number {
    if (!this.canStackWith(other)) return 0;

    const total = this.quantity + other.quantity;
    if (total <= this.maxStack) {
      this.quantity = total;
      const merged = other.quantity;
      other.quantity = 0;

      return merged;
    } else {
      const canTake = this.maxStack - this.quantity;
      this.quantity = this.maxStack;
      other.quantity = total - this.maxStack;

      return canTake;
    }
  }
}
