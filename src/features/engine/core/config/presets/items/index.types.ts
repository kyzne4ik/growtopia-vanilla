import { RARITY } from "~features/engine/core/config/game-config";

type ItemRarity = (typeof RARITY)[keyof typeof RARITY];

type ItemType = "resource" | "tool" | "weapon" | "consumable";

export interface ItemPreset {
  id: string;
  displayName: string;
  description?: string;
  type: ItemType;
  rarity: ItemRarity;
  maxStack: number;
  sprite: {
    path: string;
    width: number;
    height: number;
  };
  tool?: {
    power: number;
    effectiveOn: string[]; // Типы блоков
    durability?: number;
  };

  // Для размещаемых предметов
  placement?: {
    becomesBlockId: string;
  };
}
