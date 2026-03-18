import { Entity, System } from "~features/engine/core/base/ECS";
import { Velocity } from "~features/engine/core/components/base/transform/velocity";
import { MovementData } from "~features/engine/core/components/data/player/movement-data";
import { GroundedData } from "~features/engine/core/components/data/grounded-data";
import { PlayerData } from "~features/engine/core/components/data/player/player-data";

export class PhysicsSystem extends System {
  componentsRequired = new Set([MovementData, Velocity]);

  public onInit(): void {}

  update(entities: Set<Entity>) {
    entities.forEach((entity) => {
      const playerData = this.ecs.getComponents(entity)?.get(PlayerData);
      const movementData = this.ecs.getComponents(entity)?.get(MovementData);
      const vel = this.ecs.getComponents(entity)?.get(Velocity);
      const groundedData = this.ecs.getComponents(entity)?.get(GroundedData);

      if (!movementData || !vel || !playerData) return;

      vel.vx = 0;

      if (movementData.left) {
        vel.vx = -playerData.speed;
      }
      if (movementData.right) {
        vel.vx = playerData.speed;
      }

      if (movementData.jump && groundedData?.isGrounded) {
        vel.vy = -Math.abs(playerData.jumpHeight);
      }
    });
  }
}
