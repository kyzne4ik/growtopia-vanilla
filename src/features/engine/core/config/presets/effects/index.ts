import { EffectPreset } from "./index.types";

import damageIndicator from "./damage_indicator.json";

export class EffectsRegistry {
  private effects: Map<string, EffectPreset> = new Map();

  public readonly EFFECTS = this.effects;

  constructor() {
    this.registerItem("damage_indicator", damageIndicator as EffectPreset);
  }

  private registerItem(id: string, item: EffectPreset): void {
    this.effects.set(id, item);
  }

  public getItemById(id: string): EffectPreset | undefined {
    return this.effects.get(id);
  }
}

export const effectPresetRegistry = new EffectsRegistry();
