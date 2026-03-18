import { Entity } from "~features/engine/core/base/ECS";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { Position } from "~features/engine/core/components/base/transform/position";
import { NicknameData } from "~features/engine/core/components/data/player/nickname-data";
import { BaseRenderSystem } from "./base/base-render-system";

export class TextRenderSystem extends BaseRenderSystem {
  componentsRequired = new Set([NicknameData]);
  readonly priority: number = 500;

  update(entities: Set<Entity>) {
    entities.forEach((entity) => {
      this.renderNickname(entity);
    });
  }

  private renderNickname(entity: Entity) {
    const nicknameData = this.ecs.getComponents(entity)?.get(NicknameData);
    const position = this.ecs.getComponents(entity)?.get(Position);
    const collider = this.ecs.getComponents(entity)?.get(Collider);

    if (
      !position ||
      !collider ||
      !nicknameData ||
      collider.shape.type !== "box"
    )
      return;

    const playerCenterX = position.x + collider.shape.width / 2;
    const nicknameY = position.y - 5;

    this.ctx?.save();
    this.ctx!.font = `${nicknameData.fontSize}px ${nicknameData.fontFamily}`;
    this.ctx!.fillStyle = nicknameData.fillStyle;
    this.ctx!.textAlign = "center";
    this.ctx!.textBaseline = "bottom";
    this.ctx!.strokeStyle = nicknameData.strokeStyle;

    this.ctx?.fillText(nicknameData.nickname, playerCenterX, nicknameY);
    this.ctx?.restore();
  }
}
