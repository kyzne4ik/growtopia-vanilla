import { Component } from "~features/engine/core/base/ECS";

export class PlayerData extends Component {
  constructor(
    public maxHealth: number,
    public speed: number,
    public jumpHeight: number,
    public selectedBlockId?: string,
    public isDead: boolean = false,
    public health: number = maxHealth,
    public buildMode: boolean = false,
  ) {
    super();
  }

  takeDamage(amount: number): boolean {
    this.health = Math.max(0, this.health - amount);
    if (this.health === 0) this.isDead = true;

    return this.health === 0;
  }

  heal(amount: number): void {
    this.health = Math.min(this.maxHealth, this.health + amount);
  }

  toggleBuildMode(): void {
    this.buildMode = !this.buildMode;
  }
}
