import { System } from "~features/engine/core/base/ECS";
import { BlockActor } from "~features/engine/core/components/actors/static-actors/block-actor";
import { Position } from "~features/engine/core/components/base/transform/position";
import { BreakableBehavior } from "~features/engine/core/components/behavior/breakable-behavior";
import { BlockData } from "~features/engine/core/components/data/block-data";
import { BlockEvent } from "~features/engine/core/events/components/block-event";
import { InputEvent } from "~features/engine/core/events/components/input-event";

export class BlockBreakingSystem extends System {
  componentsRequired = new Set([BreakableBehavior]);

  update(): void {}

  onInit(): void {
    InputEvent.onClick((entityId) => {
      this.handleBlockClick(entityId);
    });
  }

  private handleBlockClick(entityId: number): void {
    const blockData = this.ecs.getComponents(entityId)?.get(BlockData);
    const blockActor = this.ecs.getComponents(entityId)?.get(BlockActor);
    const position = this.ecs.getComponents(entityId)?.get(Position);
    if (!blockData || !blockActor || !position) return;

    blockData.takeDamage(50);

    BlockEvent.emitDamage({
      entityId,
      blockType: blockActor.blockType,
      position,
    });

    if (blockData.isDestroyed) {
      BlockEvent.emitDestroy({
        entityId,
        blockType: blockActor.blockType,
        position,
      });
      this.ecs.destroyEntity(entityId);
    }
  }
}
