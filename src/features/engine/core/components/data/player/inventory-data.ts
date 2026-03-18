import { Component } from "~features/engine/core/base/ECS";
import { ItemData } from "../item-data";

export class InventoryData extends Component {
  public items: (ItemData | null)[] = [];
  public selectedSlot: number = 0;

  constructor(public capacity: number) {
    super();
    this.items = Array(capacity).fill(null);
  }

  addItem(newItem: ItemData): boolean {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];

      if (item && item.canStackWith(newItem)) {
        item.merge(newItem);
        return true;
      } else if (!item) {
        this.items[i] = newItem;
        return true;
      }
    }
    return false;
  }

  removeItem(slot: number, amount: number): ItemData | null {
    const item = this.items[slot];
    if (!item) return null;

    if (item.quantity > amount) {
      item.quantity -= amount;
      return item;
    } else if (item.quantity === amount) {
      this.items[slot] = null;
      return item;
    }
    return null;
  }

  clear(): void {
    this.items = [];
  }

  getSelectedItem(): ItemData | null {
    return this.items[this.selectedSlot];
  }
}
