import { Component } from "~features/engine/core/base/ECS";

export class BlockData extends Component {
  constructor(
    // public lastDamageTime: number,
    public readonly maxDurability: number,
    public isDestroyed: boolean = false,
    public readonly requiredTool?: string,
    public currentDurability: number = isDestroyed ? 0 : maxDurability,
    // public placedBy?: string,
  ) {
    super();
  }

  takeDamage(amount: number): void {
    if (this.isDestroyed) return;
    this.currentDurability -= amount;
    if (this.currentDurability <= 0) {
      this.isDestroyed = true;
    }
  }

  repair(amount: number): void {
    if (this.isDestroyed) return;
    this.currentDurability += amount;
    if (this.currentDurability > this.maxDurability) {
      this.currentDurability = this.maxDurability;
    }
  }
}
