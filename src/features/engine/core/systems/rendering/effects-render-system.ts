import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BaseRenderSystem } from "./base/base-render-system";
import { Entity } from "~features/engine/core/base/ECS";
import { BlockEvent } from "../../events/components/block-event";
import { Position } from "../../components/base/transform/position";
import { Sprite } from "../../components/base/render/sprite";
import { BLOCK_SIZE } from "../../config/game-config";
import { BlockActor } from "../../components/actors/static-actors/block-actor";
import { effectPresetRegistry } from "../../config/presets";
import { spriteService } from "../../services/sprite-service";

export class EffectsRenderSystem extends BaseRenderSystem {
  componentsRequired: Set<Function> = new Set([RenderLayer]);
  readonly priority = 600;

  constructor() {
    super();
    BlockEvent.onDamage((entity) =>
      this.renderDamageIndicator(entity.entityId),
    );
  }

  update(entities: Set<Entity>): void {
    this.renderEffects();
  }

  renderEffects(): void {}

  async renderDamageIndicator(entity: Entity) {
    const position = this.ecs.getComponents(entity)?.get(Position);
    const sprite = this.ecs.getComponents(entity)?.get(Sprite);
    const blockActor = this.ecs.getComponents(entity)?.get(BlockActor);

    const damageIndicator =
      effectPresetRegistry.getItemById("damage_indicator");

    if (!position || !sprite || !blockActor || !damageIndicator) return;

    const spriteDmgInd = await spriteService.loadSprite(
      damageIndicator.sprite.path,
    );

    this.ctx?.drawImage(
      spriteDmgInd,
      position.blockX,
      position.blockY,
      damageIndicator.sprite.width,
      damageIndicator.sprite.height,
    );
  }
}
