import { ECS } from "../base/ECS";

interface IEntityFactory {
  createBlock(
    x: number,
    y: number,
    block: string,
    category: "foreground" | "background",
    durability: number,
    sprite: string,
  ): number;

  createItemDrop(
    x: number,
    y: number,
    itemId: string,
    itemType: string,
    rarity: "common" | "rare" | "epic",
    quantity: number,
    maxStack: number,
    displayName: string,
    sprite: string,
  ): number;

  createItemFromBlock(
    blockEntity: number,
    itemId: string,
    itemType: string,
    quantity: number,
    maxStack: number,
    rarity: "common" | "rare" | "epic",
    displayName: string,
    sprite: string,
  ): void;
}

export type CreateEntityFactory = (ecs: ECS) => IEntityFactory;
