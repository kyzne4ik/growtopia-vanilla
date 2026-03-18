import { System } from "~features/engine/core/base/ECS";
import { Keyboard } from "~features/engine/core/components/base/interactions/keyboard";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Velocity } from "~features/engine/core/components/base/transform/velocity";
import { MovementData } from "~features/engine/core/components/data/player/movement-data";
import { Entity } from "~features/engine/core/base/ECS";

export class PlayerMovementSystem extends System {
  componentsRequired = new Set([Position, Velocity, Keyboard, MovementData]);

  update(entities: Set<Entity>) {
    entities.forEach((entity) => {
      const keyboard = this.ecs.getComponents(entity)?.get(Keyboard);
      const movementData = this.ecs.getComponents(entity)?.get(MovementData);

      if (!movementData || !keyboard) return;

      movementData.left =
        keyboard.isPressed("ArrowLeft") ||
        keyboard.isPressed("a") ||
        keyboard.isPressed("ф");
      movementData.right =
        keyboard.isPressed("ArrowRight") ||
        keyboard.isPressed("d") ||
        keyboard.isPressed("в");
      movementData.jump =
        keyboard.isPressed("ArrowUp") ||
        keyboard.isPressed("w") ||
        keyboard.isPressed(" ") ||
        keyboard.isPressed("ц");
    });
  }

  onInit() {}
}
