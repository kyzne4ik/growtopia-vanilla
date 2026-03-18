import { Entity } from "~features/engine/core/base/ECS";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BaseRenderSystem } from "./base/base-render-system";

export class BackgroundRenderSystem extends BaseRenderSystem {
  componentsRequired: Set<Function> = new Set([RenderLayer]);
  readonly priority = 100;

  update(entities: Set<Entity>): void {
    this.renderSky();
    this.renderBackgroundBlocks();
  }

  renderSky() {}

  renderBackgroundBlocks() {}
}
