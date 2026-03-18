type BlockCategory = "foreground" | "background";

type ColliderConfig =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

export interface BlockPreset {
  id: string;
  displayName: string;
  type: string;
  category: BlockCategory;
  durability: number;
  drops?: {
    itemId: string;
    quantity: number;
    chance: number; // 0-1
  }[];
  sprite: {
    path: string;
    width: number;
    height: number;
    tint?: string;
  };
  collider: ColliderConfig;

  sounds?: {
    break?: string;
    place?: string;
    step?: string;
  };
}
