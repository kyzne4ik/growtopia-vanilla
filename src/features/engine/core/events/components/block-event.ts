import { EVENTS } from "../events";
import { eventBus } from "../event-bus";

export interface IBlockEvent {
  entityId: number;
  blockType: string;
  position: { x: number; y: number };
}

export const BlockEvent = {
  onPlace: (cb: (blockEvent: IBlockEvent) => void) => {
    eventBus.on(EVENTS.BLOCK.PLACE, cb);
  },
  emitPlace: (blockEvent: IBlockEvent) => {
    eventBus.emit(EVENTS.BLOCK.PLACE, blockEvent);
  },
  onDestroy: (cb: (blockEvent: IBlockEvent) => void) => {
    eventBus.on(EVENTS.BLOCK.DESTROY, cb);
  },
  emitDestroy: (blockEvent: IBlockEvent) => {
    eventBus.emit(EVENTS.BLOCK.DESTROY, blockEvent);
  },
  onDamage: (cb: (blockEvent: IBlockEvent) => void) => {
    eventBus.on(EVENTS.BLOCK.DAMAGE, cb);
  },
  emitDamage: (blockEvent: IBlockEvent) => {
    eventBus.emit(EVENTS.BLOCK.DAMAGE, blockEvent);
  },
};
