import { System } from "~features/engine/core/base/ECS";
import { getContext2d } from "~features/engine/core/rendering/context";

export abstract class BaseRenderSystem extends System {
  protected ctx?: CanvasRenderingContext2D;
  abstract readonly priority: number;

  constructor() {
    super();
  }

  onInit(): void {
    this.ctx = getContext2d().ctx;
  }
}
