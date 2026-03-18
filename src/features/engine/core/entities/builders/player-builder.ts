import { ECS, Entity } from "~features/engine/core/base/ECS";
import { Position } from "~features/engine/core/components/base/transform/position";
import { GroundedData } from "~features/engine/core/components/data/grounded-data";
import { PlayerData } from "~features/engine/core/components/data/player/player-data";
import { MovementData } from "~features/engine/core/components/data/player/movement-data";
import { InventoryData } from "~features/engine/core/components/data/player/inventory-data";
import { PlayerPositionerData } from "~features/engine/core/components/data/player/player-positioner-data";
import { Camera } from "~features/engine/core/components/base/camera";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { Velocity } from "~features/engine/core/components/base/transform/velocity";
import { Sprite } from "~features/engine/core/components/base/render/sprite";
import { Keyboard } from "~features/engine/core/components/base/interactions/keyboard";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { PlayerActor } from "~features/engine/core/components/actors/static-actors/player-actor";
import { LayerType } from "~features/engine/core/config/game-config";
import { addCompIfExists } from "~features/engine/core/utils/ecs-helper";
import { NicknameData } from "../../components/data/player/nickname-data";

type ColliderShape =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

export class PlayerBuilder {
  private playerActor?: PlayerActor;
  private position?: Position;
  private groundedData?: GroundedData;
  private playerData?: PlayerData;
  private movementData?: MovementData;
  private inventoryData?: InventoryData;
  private playerPositionerData?: PlayerPositionerData;
  private camera?: Camera;
  private collider?: Collider;
  private velocity?: Velocity;
  private sprite?: Sprite;
  private keyboard?: Keyboard;
  private renderLayer?: RenderLayer;
  private nicknameData?: NicknameData;

  constructor(private ecs: ECS) {}

  withPlayerActor(playerType: "main" | "npc" | "enemy"): this {
    this.playerActor = new PlayerActor(playerType);
    return this;
  }

  withPosition(x: number, y: number): this {
    this.position = new Position(x, y);
    return this;
  }

  withGroundedData(isGrounded: boolean): this {
    this.groundedData = new GroundedData(isGrounded);
    return this;
  }

  withPlayerData(maxHealth: number, speed: number, jumpHeight: number): this {
    this.playerData = new PlayerData(maxHealth, speed, jumpHeight);
    return this;
  }

  withNicknameData(
    nickname: string = "Player",
    fontFamily: string = "Verdana",
    fontSize: number = 14,
    strokeStyle: string = "black",
    fillStyle: string = "black",
  ): this {
    this.nicknameData = new NicknameData(
      nickname,
      fontFamily,
      fontSize,
      strokeStyle,
      fillStyle,
    );
    return this;
  }

  withMovementData(): this {
    this.movementData = new MovementData();
    return this;
  }

  withInventoryData(size: number): this {
    this.inventoryData = new InventoryData(size);
    return this;
  }

  withPlayerPositionerData(
    pickupRange: number,
    buildRange: number,
    attackRange: number,
  ): this {
    this.playerPositionerData = new PlayerPositionerData(
      pickupRange,
      buildRange,
      attackRange,
    );
    return this;
  }

  withCamera(x: number = 0, y: number = 0) {
    this.camera = new Camera(x, y);
    return this;
  }

  withCollider(shape: ColliderShape) {
    this.collider = new Collider(shape);
    return this;
  }

  withVelocity() {
    this.velocity = new Velocity();
    return this;
  }

  withSprite(image: HTMLImageElement, visualSize: { w: number; h: number }) {
    this.sprite = new Sprite(image, visualSize);
    return this;
  }

  withKeyboard() {
    this.keyboard = new Keyboard();
    return this;
  }

  withRenderLayer() {
    this.renderLayer = new RenderLayer(LayerType.CHARACTER);
    return this;
  }

  build(): Entity {
    const entity = this.ecs.addEntity();

    addCompIfExists(this.ecs, entity, this.playerActor);
    addCompIfExists(this.ecs, entity, this.position);
    addCompIfExists(this.ecs, entity, this.groundedData);
    addCompIfExists(this.ecs, entity, this.playerData);
    addCompIfExists(this.ecs, entity, this.sprite);
    addCompIfExists(this.ecs, entity, this.renderLayer);
    addCompIfExists(this.ecs, entity, this.keyboard);
    addCompIfExists(this.ecs, entity, this.camera);
    addCompIfExists(this.ecs, entity, this.collider);
    addCompIfExists(this.ecs, entity, this.velocity);
    addCompIfExists(this.ecs, entity, this.movementData);
    addCompIfExists(this.ecs, entity, this.inventoryData);
    addCompIfExists(this.ecs, entity, this.playerPositionerData);
    addCompIfExists(this.ecs, entity, this.nicknameData);

    return entity;
  }
}
