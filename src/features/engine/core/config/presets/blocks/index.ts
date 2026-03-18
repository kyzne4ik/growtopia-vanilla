import { BlockPreset } from "./index.types";

import dirtBlock from "./dirt.json";
import brickBlock from "./brick.json";
import sandBlock from "./sand.json";

export class BlockPresetRegistry {
  private blocks: Map<string, BlockPreset> = new Map();

  public readonly BLOCKS = this.blocks;

  constructor() {
    this.registerBlock("dirt", dirtBlock as BlockPreset);
    this.registerBlock("brick", brickBlock as BlockPreset);
    this.registerBlock("sand", sandBlock as BlockPreset);
  }

  private registerBlock(id: string, block: BlockPreset): void {
    this.blocks.set(id, block);
  }

  public getBlockById(id: string): BlockPreset | undefined {
    return this.blocks.get(id);
  }
}

export const blockPresetRegistry = new BlockPresetRegistry();
