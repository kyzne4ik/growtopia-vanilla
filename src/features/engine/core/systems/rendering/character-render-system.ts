import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BaseRenderSystem } from "./base/base-render-system";
import { Entity } from "~features/engine/core/base/ECS";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Sprite } from "~features/engine/core/components/base/render/sprite";
import { PlayerActor } from "~features/engine/core/components/actors/static-actors/player-actor";

export class CharacterRenderSystem extends BaseRenderSystem {
  componentsRequired: Set<Function> = new Set([RenderLayer]);
  readonly priority = 400;

  update(entities: Set<Entity>): void {
    entities.forEach((entity) => this.renderCharacter(entity));
  }

  renderCharacter(entity: Entity): void {
    const position = this.ecs.getComponents(entity)?.get(Position);
    const sprite = this.ecs.getComponents(entity)?.get(Sprite);
    const playerActor = this.ecs.getComponents(entity)?.get(PlayerActor);

    if (!position || !sprite || !playerActor) return;

    this.ctx?.drawImage(
      sprite.image,
      position.x,
      position.y,
      sprite.visualSize.w,
      sprite.visualSize.h,
    );
  }
}
