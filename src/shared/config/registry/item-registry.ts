import { ITEMS, getItemDefinition, ItemDefinition } from "~shared/config/items";

export class ItemRegistry {
  private definitions = new Map<string, ItemDefinition>();
  
  constructor() {
    this.init();
  }
  
  private init() {
    Object.values(ITEMS).forEach(item => {
      this.definitions.set(item.id, item);
    });
  }
  
  get(itemId: string): ItemDefinition {
    const def = this.definitions.get(itemId);
    if (!def) {
      throw new Error(`Item not found in registry: ${itemId}`);
    }
    return def;
  }
  
  getAll(): ItemDefinition[] {
    return Array.from(this.definitions.values());
  }
  
  getByType(type: string): ItemDefinition[] {
    return this.getAll().filter(item => item.type === type);
  }
  
  getPlaceableItems(): ItemDefinition[] {
    return this.getAll().filter(item => item.placeable);
  }
  
  // Для быстрого доступа
  getSprite(itemId: string): string {
    return this.get(itemId).sprite;
  }
  
  getMaxStack(itemId: string): number {
    return this.get(itemId).maxStack;
  }
  
  getDisplayName(itemId: string): string {
    return this.get(itemId).displayName;
  }
}

export const itemRegistry = new ItemRegistry();