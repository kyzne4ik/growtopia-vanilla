import { BLOCK_SIZE } from "~features/engine/core/config/game-config";
import { Component } from "~features/engine/core/base/ECS";

export class Position extends Component {
  constructor(
    public x: number,
    public y: number,
  ) {
    super();
  }

  get gridX() {
    return Math.floor(this.x / BLOCK_SIZE);
  }

  get gridY() {
    return Math.floor(this.y / BLOCK_SIZE);
  }

  get blockX() {
    return this.gridX * BLOCK_SIZE;
  }

  get blockY() {
    return this.gridY * BLOCK_SIZE;
  }
  
  isInSameCell(other: Position): boolean {
    return this.gridX === other.gridX && this.gridY === other.gridY;
  }

  distanceTo(other: Position): number {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
