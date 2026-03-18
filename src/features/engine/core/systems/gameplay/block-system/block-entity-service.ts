import { ECS, Entity } from "../../../base/ECS";
import { BLOCK_SIZE } from "~features/engine/core/config/game-config";
import { Position } from "~features/engine/core/components/base/transform/position";
import { PlayerPositionerData } from "~features/engine/core/components/data/player/player-positioner-data";
import { BuildModeData } from "../../components/data/player/build-mode-data";
import { ForegroundBlock } from "../../components/data";

export class BlockEntityService {
  private ecs: ECS;

  constructor(ecs: ECS) {
    this.ecs = ecs;
  }

  findBlockEntity(
    gridX: number,
    gridY: number,
  ):
    | {
        block: ForegroundBlock;
        entity: Entity;
      }
    | undefined
  {
    const entities = this.ecs.getAllEntities();

    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);

      if (comps?.has(ForegroundBlock)) {
        const block = comps.get(ForegroundBlock);

        if (block && block.gridX === gridX && block.gridY === gridY) {
          return { block, entity };
        }
      }
    }
  }

  inPlayerRange(gridX: number, gridY: number): boolean {
    const entities = this.ecs.getAllEntities();

    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);

      if (comps?.has(Position) && comps?.has(Positioner)) {
        const pos = comps.get(Position);
        const positioner = comps.get(Positioner);
        const buildMode = comps.get(BuildMode);

        if (!pos || !positioner) return false;

        // проверяем, что позиционер выключен
        if (buildMode?.mode) return false;

        const playerGridX = Math.floor(pos?.x / BLOCK_SIZE);
        const playerGridY = Math.floor(pos?.y / BLOCK_SIZE);

        const dx_start = playerGridX - positioner.range;
        const dy_start = playerGridY - positioner.range;

        const dx_end = playerGridX + positioner.range;
        const dy_end = playerGridY + positioner.range;

        return (
          gridX <= dx_end &&
          gridX >= dx_start &&
          gridY <= dy_end &&
          gridY >= dy_start
        );
      }
    }
    return false;
  }
}
