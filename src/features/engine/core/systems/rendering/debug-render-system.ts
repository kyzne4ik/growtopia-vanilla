import { Entity } from "~features/engine/core/base/ECS";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { Position } from "~features/engine/core/components/base/transform/position";
import { BaseRenderSystem } from "./base/base-render-system";
import { BlockActor } from "~features/engine/core/components/actors/static-actors/block-actor";
import { PlayerActor } from "~features/engine/core/components/actors/static-actors/player-actor";

const DEBUG_COLOR = "#BF77F6";

export class DebugRenderSystem extends BaseRenderSystem {
  public componentsRequired = new Set([RenderLayer, Collider, Position]);
  readonly priority: number = 700;

  update(entities: Set<Entity>) {
    entities.forEach((entity) => {
      this.renderColliderBlocks(entity);
      this.renderColliderCharacters(entity);
    });
  }

  renderColliderBlocks(entity: Entity) {
    const blockActor = this.ecs.getComponents(entity)?.get(BlockActor);
    const collider = this.ecs.getComponents(entity)?.get(Collider);
    const position = this.ecs.getComponents(entity)?.get(Position);

    if (!blockActor || !collider || !position || collider.shape.type !== "box")
      return;

    this.ctx?.beginPath();
    this.ctx?.rect(
      position.blockX,
      position.blockY,
      collider.shape.width,
      collider.shape.height,
    );
    this.ctx!.strokeStyle = DEBUG_COLOR;
    this.ctx?.stroke();

    this.renderCenterLine(entity, { x: position.blockX, y: position.blockY });
  }

  renderColliderCharacters(entity: Entity) {
    const playerActor = this.ecs.getComponents(entity)?.get(PlayerActor);
    const collider = this.ecs.getComponents(entity)?.get(Collider);
    const position = this.ecs.getComponents(entity)?.get(Position);

    if (!playerActor || !collider || !position || collider.shape.type !== "box")
      return;

    this.ctx?.save();
    this.ctx?.beginPath();
    this.ctx?.rect(
      position.x,
      position.y,
      collider.shape.width,
      collider.shape.height,
    );
    this.ctx!.strokeStyle = DEBUG_COLOR;
    this.ctx?.stroke();
    this.ctx?.restore();

    this.renderCenterLine(entity, position);
  }

  renderCenterLine(entity: Entity, position: { x: number; y: number }) {
    const collider = this.ecs.getComponents(entity)?.get(Collider);

    if (!collider || collider.shape.type !== "box") return;

    const centerX = position.x + collider.shape.width / 2;
    const centerY = position.y + collider.shape.height / 2;

    const objTop = position.y;
    const objBottom = position.y + collider.shape.height;

    this.ctx?.save();
    this.ctx?.beginPath();
    this.ctx!.fillStyle = DEBUG_COLOR;
    this.ctx?.moveTo(centerX, objTop);
    this.ctx?.lineTo(centerX, objBottom);
    this.ctx!.lineWidth = 2;
    this.ctx?.stroke();
    this.ctx?.restore();

    this.ctx?.save();
    this.ctx!.fillStyle = DEBUG_COLOR;
    this.ctx?.fillRect(centerX - 5, centerY - 5, 10, 10);
    this.ctx?.restore();
  }
}
