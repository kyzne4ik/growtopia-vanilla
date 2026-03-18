import { System } from "../base/ECS";
import { getContext2d } from "../rendering/Context";
import { Position } from "../components/Position";
import { Renderable } from "../components/Renderable";

function renderShadow(ctx, pos, rend) {
  ctx.save();

  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = -4;
  ctx.shadowOffsetY = 4;

  ctx.fillStyle = "rgba(50, 50, 50, 0.4)";
  ctx.beginPath();
  ctx.arc(pos.x, pos.y, rend.radius, 0, Math.PI * 2, false);
  ctx.fill();

  ctx.restore();
}

function renderPlayer(ctx, pos, rend) {
  ctx.fillStyle = rend.color;
  ctx.beginPath();
  // ctx.fillRect(pos.x, pos.y, rend.rect, rend.rect);
  ctx.arc(pos.x, pos.y, rend.radius, Math.PI * 2, false);
  ctx.fill();
}

export class RenderSystem extends System {
  componentsRequired = new Set([Position, Renderable]);

  update(entities) {
    const { ctx } = getContext2d();

    for (let entity of entities) {
      let pos = this.ecs.getComponents(entity).get(Position);
      let rend = this.ecs.getComponents(entity).get(Renderable);

      renderShadow(ctx, pos, rend);
      renderPlayer(ctx, pos, rend);
    }
  }
}
