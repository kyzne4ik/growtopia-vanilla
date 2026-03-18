import { ECS, Entity } from "~features/engine/core/base/ECS";
import { Sprite } from "~features/engine/core/components/base/render/sprite";
import { ItemActor } from "~features/engine/core/components/actors/static-actors/item-actor";
import { ItemData } from "~features/engine/core/components/data/item-data";
import { Position } from "~features/engine/core/components/base/transform/position";
import { Collider } from "~features/engine/core/components/base/physics/collider";
import { RenderLayer } from "~features/engine/core/components/base/render/render-layer";
import { PickableBehavior } from "~features/engine/core/components/behavior/pickable-behavior";
import { LayerType, RARITY } from "~features/engine/core/config/game-config";
import { addCompIfExists } from "~features/engine/core/utils/ecs-helper";

type ColliderShape =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

export class ItemBuilder {
  private itemActor?: ItemActor;
  private itemData?: ItemData;
  private position?: Position;
  private collider?: Collider;
  private renderLayer?: RenderLayer;
  private pickableBehavior?: PickableBehavior;
  private sprite?: Sprite;

  constructor(private ecs: ECS) {}

  withItemActor(
    itemType: string,
    rarity: (typeof RARITY)[keyof typeof RARITY],
  ) {
    this.itemActor = new ItemActor(itemType, rarity);
    return this;
  }

  withItemData(
    itemId: string,
    quantity: number,
    maxStack: number,
    displayName: string,
    itemType: string,
  ) {
    this.itemData = new ItemData(
      itemId,
      quantity,
      maxStack,
      displayName,
      itemType,
    );
    return this;
  }

  withPosition(x: number, y: number) {
    this.position = new Position(x, y);
    return this;
  }

  withCollider(shape: ColliderShape) {
    this.collider = new Collider(shape);
    return this;
  }

  withRenderLayer() {
    this.renderLayer = new RenderLayer(LayerType.ITEMS);
    return this;
  }

  withPickableBehavior() {
    this.pickableBehavior = new PickableBehavior();
    return this;
  }

  withSprite(image: HTMLImageElement, visualSize: { w: number; h: number }) {
    this.sprite = new Sprite(image, visualSize);
    return this;
  }

  build(): Entity {
    const entity = this.ecs.addEntity();

    addCompIfExists(this.ecs, entity, this.itemActor);
    addCompIfExists(this.ecs, entity, this.itemData);
    addCompIfExists(this.ecs, entity, this.position);
    addCompIfExists(this.ecs, entity, this.collider);
    addCompIfExists(this.ecs, entity, this.renderLayer);
    addCompIfExists(this.ecs, entity, this.pickableBehavior);
    addCompIfExists(this.ecs, entity, this.sprite);

    return entity;
  }
}
