import { System } from "../base/ECS.js";
import { Pickable } from "../components/Pickable.js";
import { Item } from "../components/Item.js";
import { Input } from "../input/Input.js";
import { Position } from "../components/Position.js";
import { G } from "../globals/G.js";
import { InventoryEvent } from "../events/components/inventory-event.js";

export class PickupSystem extends System {
  componentsRequired = new Set([Pickable, Item, Position]);

  update(entities) {
    const playerEntity = this.getPlayerEntity();

    const playerPos = this.ecs.getComponents(playerEntity).get(Position);

    for (let entity of entities) {
      const pickable = this.ecs.getComponents(entity).get(Pickable);
      const item = this.ecs.getComponents(entity).get(Item);
      const itemPos = this.ecs.getComponents(entity).get(Position);

      const distance = Math.hypot(
        playerPos.x - itemPos.x,
        playerPos.y - itemPos.y,
      );

      if (distance < pickable.range) {
        console.log("pickup item");
        this.pickUpItem(item.type);
        this.ecs.destroyEntity(entity);
      }
    }
  }

  getPlayerEntity() {
    const entities = this.ecs.getAllEntities();
    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);
      if (comps.has(Input)) {
        return entity;
      }
    }
  }

  pickUpItem(typeBlock) {
    InventoryEvent.emitPickup(typeBlock);
    // G.inventory.addItem({
    //   type: typeBlock
    // });
    console.log(G.inventory);
  }
}
