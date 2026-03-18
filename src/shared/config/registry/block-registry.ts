import {
  BLOCKS,
  getBlockDefinition,
  BlockDefinition,
} from "~shared/config/blocks";

export class BlockRegistry {
  private definitions = new Map<string, BlockDefinition>();

  constructor() {
    this.init();
  }

  private init() {
    // Загружаем все определения
    Object.values(BLOCKS).forEach((block) => {
      this.definitions.set(block.id, block);
    });
  }

  get(blockId: string): BlockDefinition {
    const def = this.definitions.get(blockId);
    if (!def) {
      throw new Error(`Block not found in registry: ${blockId}`);
    }
    return def;
  }

  getAll(): BlockDefinition[] {
    return Array.from(this.definitions.values());
  }

  getForegroundBlocks(): BlockDefinition[] {
    return this.getAll().filter((b) => b.category === "foreground");
  }

  getBackgroundBlocks(): BlockDefinition[] {
    return this.getAll().filter((b) => b.category === "background");
  }

  // Для быстрого доступа
  getSprite(blockId: string): string {
    return this.get(blockId).sprite;
  }

  getDurability(blockId: string): number {
    return this.get(blockId).durability;
  }

  getBreakTime(blockId: string): number {
    return this.get(blockId).breakTime;
  }
}

export const blockRegistry = new BlockRegistry();
