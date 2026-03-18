import { Entity } from "~features/engine/core/base/ECS";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BaseRenderSystem } from "./base/base-render-system";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Sprite } from "~features/engine/core/components/base/render/sprite";
import { BlockActor } from "~features/engine/core/components/actors/static-actors/block-actor";

export class ForegroundRenderSystem extends BaseRenderSystem {
  componentsRequired: Set<Function> = new Set([RenderLayer]);
  readonly priority = 200;

  update(entities: Set<Entity>): void {
    entities.forEach((entity) => {
      this.renderForegroundBlocks(entity);
    });
  }

  renderForegroundBlocks(entity: Entity) {
    const position = this.ecs.getComponents(entity)?.get(Position);
    const sprite = this.ecs.getComponents(entity)?.get(Sprite);
    const blockActor = this.ecs.getComponents(entity)?.get(BlockActor);

    if (!position || !sprite || !blockActor) return;

    this.ctx?.drawImage(
      sprite.image,
      position.blockX,
      position.blockY,
      sprite.visualSize.w,
      sprite.visualSize.h,
    );
  }
}
