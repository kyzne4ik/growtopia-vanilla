import { ItemPreset } from "./index.types";

import dirtItem from "./dirt_clump.json";
import brickItem from "./brick.json";
import sandItem from "./sand.json";

export class ItemPresetRegistry {
  private items: Map<string, ItemPreset> = new Map();

  public readonly ITEMS = this.items;

  constructor() {
    this.registerItem("dirt_clump", dirtItem as ItemPreset);
    this.registerItem("brick", brickItem as ItemPreset);
    this.registerItem("sand", sandItem as ItemPreset);
  }

  private registerItem(id: string, item: ItemPreset): void {
    this.items.set(id, item);
  }

  public getItemById(id: string): ItemPreset | undefined {
    return this.items.get(id);
  }
}

export const itemPresetRegistry = new ItemPresetRegistry();
