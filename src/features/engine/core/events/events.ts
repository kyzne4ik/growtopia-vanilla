export const EVENTS = {
  INVENTORY: {
    CHOSE: "inventory.chose",
    PICKUP: "inventory.pickup",
  } as const,
  BLOCK: {
    PLACE: "block.place",
    DAMAGE: "block.damage",
    DESTROY: "block.destroy",
    INTERACT: "block.interact",
  } as const,
  INPUT: {
    CLICK: "input.click",
  } as const,
} as const;
