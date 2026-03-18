import { Entity, System } from "~features/engine/core/base/ECS";
import { Clickable } from "~features/engine/core/components/base/interactions/clickable";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { getContext2d } from "~features/engine/core/rendering/context";
import { InputEvent } from "~features/engine/core/events/components/input-event";

export class MouseEventSystem extends System {
  public componentsRequired: Set<Function> = new Set([
    Clickable,
    Position,
    Collider,
  ]);
  private canvasRect: DOMRect | null = null;
  private clickBuffer: { clientX: number; clientY: number } | null = null;

  public onInit(): void {
    const { canvas } = getContext2d();

    canvas.addEventListener("click", ({ clientX, clientY }) => {
      this.clickBuffer = {
        clientX: clientX - (this.canvasRect?.left || 0),
        clientY: clientY - (this.canvasRect?.top || 0),
      };
    });

    window.addEventListener("resize", () => {
      this.canvasRect = canvas.getBoundingClientRect();
    });
  }

  public update(entities: Set<Entity>): void {
    if (!this.clickBuffer) return;
    const { clientX, clientY } = this.clickBuffer;

    entities.forEach((entity) => {
      const clickable = this.ecs.getComponents(entity)?.get(Clickable);
      const position = this.ecs.getComponents(entity)?.get(Position);
      const collider = this.ecs.getComponents(entity)?.get(Collider);

      if (!clickable || !position || !collider) return;

      const transform = getContext2d().ctx.getTransform();

      const worldClientX = (clientX - transform.e) / transform.a;
      const worldClientY = (clientY - transform.f) / transform.d;

      this.handleClick(
        worldClientX,
        worldClientY,
        entity,
        clickable,
        position,
        collider,
      );
    });
    this.clickBuffer = null;
  }

  private handleClick(
    clientX: number,
    clientY: number,
    entityId: Entity,
    clickable: Clickable,
    position: Position,
    collider: Collider,
  ) {
    const { blockX, blockY } = position;
    const { shape } = collider;

    if (shape.type !== "box") return;

    if (
      clickable.isWithinBounds(
        clientX,
        clientY,
        blockX,
        blockY,
        shape.width,
        shape.height,
      )
    ) {
      InputEvent.emitClick(entityId);
      clickable.onClick?.();
    }
  }
}
