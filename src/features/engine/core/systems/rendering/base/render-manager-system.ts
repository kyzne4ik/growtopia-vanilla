import { System } from "~features/engine/core/base/ECS";
import { BaseRenderSystem } from "./base-render-system";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { BackgroundRenderSystem } from "~features/engine/core/systems/rendering/background-render-system";
import { ForegroundRenderSystem } from "~features/engine/core/systems/rendering/foreground-render-system";
import { CharacterRenderSystem } from "~features/engine/core/systems/rendering/character-render-system";
import { ItemRenderSystem } from "~features/engine/core/systems/rendering/items-render-system";
import { EffectsRenderSystem } from "~features/engine/core/systems/rendering/effects-render-system";
import { ClearCanvasSystem } from "~features/engine/core/systems/rendering/clear-canvas-system";
import { TextRenderSystem } from "~features/engine/core/systems/rendering/text-render-system";
import { DebugRenderSystem } from "../debug-render-system";
import {
  WORLD_HEIGHT,
  WORLD_WIDTH,
} from "~features/engine/core/config/game-config";
import { CameraSystem } from "../camera-system";

export class RenderManagerSystem extends System {
  public componentsRequired: Set<Function> = new Set([RenderLayer]);
  private renderSystems: BaseRenderSystem[];

  constructor() {
    super();
    this.renderSystems = [
      new ClearCanvasSystem(),
      new CameraSystem(WORLD_HEIGHT, WORLD_WIDTH),
      new BackgroundRenderSystem(),
      new ForegroundRenderSystem(),
      new ItemRenderSystem(),
      new CharacterRenderSystem(),
      new TextRenderSystem(),
      new EffectsRenderSystem(),
      new DebugRenderSystem(),
    ];
    this.sortSystems();
  }

  onInit(): void {
    this.registerSystems();
  }

  public update(): void {}

  private sortSystems(): void {
    this.renderSystems.sort((a, b) => a.priority - b.priority);
  }

  private registerSystems(): void {
    this.renderSystems.forEach((system) => this.ecs.addSystem(system));
  }
}
