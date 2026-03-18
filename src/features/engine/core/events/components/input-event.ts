import { EVENTS } from "../events";
import { eventBus } from "../event-bus";

export const InputEvent = {
  onClick: (cb: (entityId: number) => void) => {
    eventBus.on(EVENTS.INPUT.CLICK, cb);
  },
  emitClick: (entityId: number) => {
    eventBus.emit(EVENTS.INPUT.CLICK, entityId);
  },
};
