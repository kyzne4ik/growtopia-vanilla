import { Entity, System } from "~features/engine/core/base/ECS";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Velocity } from "~features/engine/core/components/base/transform/velocity";
import { GroundedData } from "~features/engine/core/components/data/grounded-data";
import { BlockActor } from "~features/engine/core/components/actors/static-actors/block-actor";

export class CollisionSystem extends System {
  componentsRequired = new Set([Collider, Position, Velocity]);

  public onInit(): void {}

  update(entities: Set<Entity>) {
    for (let entity of entities) {
      const pos = this.ecs.getComponents(entity)?.get(Position);
      const vel = this.ecs.getComponents(entity)?.get(Velocity);
      const collider = this.ecs.getComponents(entity)?.get(Collider);
      const groundedData = this.ecs.getComponents(entity)?.get(GroundedData);

      if (
        !pos ||
        !vel ||
        !groundedData ||
        !collider ||
        collider.shape.type !== "box"
      )
        continue;

      groundedData.isGrounded = this.checkCollision(
        pos.x + vel.vx,
        pos.y + vel.vy,
        collider.shape.width,
        collider.shape.height,
      );

      const newX = pos.x + vel.vx;
      if (
        !this.checkCollision(
          newX,
          pos.y,
          collider.shape.width,
          collider.shape.height,
        )
      ) {
        pos.x = newX;
      } else {
        vel.vx = 0;
      }

      const newY = pos.y + vel.vy;
      if (
        !this.checkCollision(
          pos.x,
          newY,
          collider.shape.width,
          collider.shape.height,
        )
      ) {
        pos.y = newY;
      } else {
        vel.vy = 0;
      }
    }
  }

  checkCollision(
    pixelX: number,
    pixelY: number,
    width: number,
    height: number,
  ) {
    const allEntities = this.ecs.getAllEntities();

    for (let otherEntity of allEntities) {
      const comps = this.ecs.getComponents(otherEntity);

      if (!comps?.has(BlockActor)) continue;

      const pos = comps.get(Position);
      const col = comps.get(Collider);

      if (!pos || !col || col.shape.type !== "box") continue;

      const collision =
        pixelX < pos.blockX + col.shape.width &&
        pixelX + width > pos.blockX &&
        pixelY < pos.blockY + col.shape.height &&
        pixelY + height > pos.blockY;

      if (collision) {
        return true;
      }
    }

    return false;
  }
}
