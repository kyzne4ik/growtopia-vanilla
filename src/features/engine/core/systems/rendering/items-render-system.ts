import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BaseRenderSystem } from "./base/base-render-system";
import { Entity } from "../../base/ECS";

export class ItemRenderSystem extends BaseRenderSystem {
  componentsRequired: Set<Function> = new Set([RenderLayer]);
  readonly priority = 400;

  update(entities: Set<Entity>): void {
    this.renderItems();
  }

  renderItems() {}
}
