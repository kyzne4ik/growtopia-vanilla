import { Entity } from "../../base/ECS";
import { Camera } from "../../components/base/camera";
import { Keyboard } from "../../components/base/interactions/keyboard";
import { Collider } from "../../components/base/physics/collider";
import { Position } from "../../components/base/transform/position";
import { CameraFollowTag } from "../../components/tags/camera-follow-tag";
import { CAMERA_SMOOTHING } from "../../config/game-config";
import { getContext2d } from "../../rendering/context";
import { BaseRenderSystem } from "./base/base-render-system";

export class CameraSystem extends BaseRenderSystem {
  componentsRequired = new Set([Position, Camera, CameraFollowTag]);
  readonly priority = 1;

  private worldWidth: number;
  private worldHeight: number;
  private viewportWidth: number;
  private viewportHeight: number;

  private isZoom: boolean;
  private eWasPressed: boolean;
  private targetZoom: number;
  private currentZoom: number = 1;

  constructor(worldWidth: number, worldHeight: number) {
    super();
    const { ctx, canvas } = getContext2d();
    this.worldWidth = worldWidth;
    this.worldHeight = worldHeight;
    this.viewportWidth = ctx.canvas.width;
    this.viewportHeight = ctx.canvas.height;

    this.isZoom = false;
    this.eWasPressed = false;
    this.targetZoom = 1;
    this.currentZoom = 1;
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      this.currentZoom = Math.max(
        0.1,
        Math.min(5, this.currentZoom - Math.sign(event.deltaY) * 0.05),
      );
    });
    canvas.addEventListener("reset", () => {
      this.currentZoom = 1;
    });
  }

  public onInit(): void {}

  update(entities: Set<Entity>) {
    const { ctx } = getContext2d();

    entities.forEach((entity) => {
      const playerPos = this.ecs.getComponents(entity)?.get(Position);
      const collider = this.ecs.getComponents(entity)?.get(Collider);
      const camera = this.ecs.getComponents(entity)?.get(Camera);
      const keyboard = this.ecs.getComponents(entity)?.get(Keyboard);

      if (
        !playerPos ||
        !camera ||
        !keyboard ||
        !collider ||
        collider.shape.type !== "box"
      )
        return;

      const targetX = playerPos.x + collider.shape.width / 2;
      const targetY = playerPos.y + collider.shape.height / 2;

      camera.x += (targetX - camera.x) * CAMERA_SMOOTHING;
      camera.y += (targetY - camera.y) * CAMERA_SMOOTHING;

      ctx.setTransform(
        this.currentZoom,
        0,
        0,
        this.currentZoom,
        -camera.x * this.currentZoom + this.viewportWidth / 2,
        -camera.y * this.currentZoom + this.viewportHeight / 2,
      );
    });
  }
}
