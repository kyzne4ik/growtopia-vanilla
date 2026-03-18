import { BaseRenderSystem } from "./base/base-render-system";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";

export class ClearCanvasSystem extends BaseRenderSystem {
  componentsRequired = new Set([RenderLayer]);
  readonly priority = 0;

  update() {
    this.ctx?.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx?.clearRect(0, 0, this.ctx!.canvas.width, this.ctx!.canvas.height);
  }
}
