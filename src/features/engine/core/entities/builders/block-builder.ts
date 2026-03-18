import { ECS, Entity } from "~features/engine/core/base/ECS";
import { Position } from "~features/engine/core/components/base/transform/position";
import { BlockActor } from "~features/engine/core/components/actors/static-actors/block-actor";
import { BlockData } from "~features/engine/core/components/data/block-data";
import { BreakableBehavior } from "~features/engine/core/components/behavior/breakable-behavior";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { LayerService } from "~features/engine/core/services/layer-service";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { Sprite } from "~features/engine/core/components/base/render/sprite";
import { addCompIfExists } from "~features/engine/core/utils/ecs-helper";
import { Clickable } from "../../components/base/interactions/clickable";

type ColliderShape =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

type BlockCategory = "foreground" | "background";

export class BlockBuilder {
  private position?: Position;
  private blockActor?: BlockActor;
  private blockData?: BlockData;
  private breakableBehavior?: BreakableBehavior;
  private renderLayer?: RenderLayer;
  private collider?: Collider;
  private sprite?: Sprite;
  private clickable?: Clickable;

  constructor(
    private ecs: ECS,
    private layerService: LayerService,
  ) {}

  withPosition(x: number, y: number): this {
    this.position = new Position(x, y);
    return this;
  }

  withBlockActor(type: string, category: BlockCategory): this {
    this.blockActor = new BlockActor(type, category);
    this.renderLayer = new RenderLayer(this.layerService.getLayer(category));
    return this;
  }

  withBlockData(maxDurability: number): this {
    this.blockData = new BlockData(maxDurability);
    return this;
  }

  withBreakableBehavior(): this {
    this.breakableBehavior = new BreakableBehavior();
    return this;
  }

  withCollider(shape: ColliderShape): this {
    this.collider = new Collider(shape);
    return this;
  }

  withSprite(
    image: HTMLImageElement,
    visualSize: { w: number; h: number },
  ): this {
    this.sprite = new Sprite(image, visualSize);
    return this;
  }

  withClickable(button: "left" | "right", onClick?: () => void): this {
    this.clickable = new Clickable(button, { onClick });
    return this;
  }

  build(): Entity {
    const entity = this.ecs.addEntity();

    addCompIfExists(this.ecs, entity, this.position);
    addCompIfExists(this.ecs, entity, this.blockActor);
    addCompIfExists(this.ecs, entity, this.blockData);
    addCompIfExists(this.ecs, entity, this.breakableBehavior);
    addCompIfExists(this.ecs, entity, this.renderLayer);
    addCompIfExists(this.ecs, entity, this.collider);
    addCompIfExists(this.ecs, entity, this.sprite);
    addCompIfExists(this.ecs, entity, this.clickable);

    return entity;
  }
}
