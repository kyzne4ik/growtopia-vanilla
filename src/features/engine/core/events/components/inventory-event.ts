import { EVENTS } from "../events";
import { eventBus } from "../event-bus";

export interface IInventoryEvent {
  entityId: number;
  itemId: string;
  slot: number;
  quantity: number;
};

export const InventoryEvent = {
  onChose: (cb: (inventoryEvent: IInventoryEvent) => void) => {
    eventBus.on(EVENTS.INVENTORY.CHOSE, cb);
  },
  emitChose: (inventoryEvent: IInventoryEvent) => {
    eventBus.emit(EVENTS.INVENTORY.CHOSE, inventoryEvent);
  },
  onPickup: (cb: (inventoryEvent: IInventoryEvent) => void) => {
    eventBus.on(EVENTS.INVENTORY.PICKUP, cb);
  },
  emitPickup: (inventoryEvent: IInventoryEvent) => {
    eventBus.emit(EVENTS.INVENTORY.PICKUP, inventoryEvent);
  },
};
