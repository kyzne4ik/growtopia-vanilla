import { System } from "../base/ECS";
import { getContext2d } from "../rendering/Context";
import { Position } from "../components/Position";
import { Positioner } from "../components/Positioner";
import { BuildMode } from "../components/BuildMode";

export class PositionerRenderSystem extends System {
  componentsRequired = new Set([Positioner, Position, BuildMode]);

  constructor() {
    super();
    this.positionerSize = 64;
    this.positionerColor = "rgba(173, 216, 230, 0.3)";
    this.positionerStrokeStyle = "rgba(100, 149, 237, 0.6)";
    this.positionerStrokeSize = 2;
  }

  update(entities) {
    const { ctx } = getContext2d();

    for (let entity of entities) {
      const positioner = this.ecs.getComponents(entity).get(Positioner);
      const pos = this.ecs.getComponents(entity).get(Position);
      const { buildMode } = this.ecs.getComponents(entity).get(BuildMode);

      if (!buildMode) continue;

      const playerGridX = Math.floor(pos.x / this.positionerSize);
      const playerGridY = Math.floor(pos.y / this.positionerSize);

      for (let dx = -positioner.range; dx <= positioner.range; dx++) {
        for (let dy = -positioner.range; dy <= positioner.range; dy++) {
          const x = (dx + playerGridX) * this.positionerSize;
          const y = (dy + playerGridY) * this.positionerSize;

          if (dx === 0 && dy === 0) continue; // на позиции игрока не рисуем!

          ctx.fillStyle = this.positionerColor;
          ctx.fillRect(x, y, this.positionerSize, this.positionerSize);

          ctx.strokeStyle = this.positionerStrokeStyle;
          ctx.lineWidth = this.positionerStrokeSize;
          ctx.strokeRect(x, y, this.positionerSize, this.positionerSize);
        }
      }
    }
  }
}
