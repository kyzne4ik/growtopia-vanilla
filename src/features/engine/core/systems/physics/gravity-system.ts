import { Entity, System } from "~features/engine/core/base/ECS";
import { Velocity } from "~features/engine/core/components/base/transform/velocity";
import {
  GRAVITY,
  MAX_FALL_SPEED,
} from "~features/engine/core/config/game-config";

export class GravitySystem extends System {
  componentsRequired = new Set([Velocity]);

  public onInit(): void {}

  update(entities: Set<Entity>) {
    entities.forEach((entity) => {
      const vel = this.ecs.getComponents(entity)?.get(Velocity);

      if (!vel) return;

      vel.vy += GRAVITY;

      if (vel.vy > MAX_FALL_SPEED) {
        vel.vy = MAX_FALL_SPEED;
      }
    });
  }
}
