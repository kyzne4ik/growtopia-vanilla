import { Entity, System } from "~features/engine/core/base/ECS";
import { ItemActor } from "~features/engine/core/components/actors/static-actors/item-actor";
import { ItemData } from "~features/engine/core/components/data/item-data";
import { BlockEvent } from "~features/engine/core/events/components/block-event";

export class DropItemSystem extends System {
  public componentsRequired: Set<Function> = new Set([ItemActor, ItemData]);

  constructor() {
    super();
  }

  public onInit(): void {
    BlockEvent.onDestroy((event) => {});
  }

  public update(entities: Set<Entity>): void {}
}
