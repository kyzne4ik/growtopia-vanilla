export type PlayerType = "main" | "npc" | "enemy";

type ColliderConfig =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

export interface CharacterPreset {
  id: string;
  displayName: string;
  type: PlayerType;
  stats: {
    maxHealth: number;
    speed: number;
    jumpHeight: number;
  };
  interaction: {
    pickupRange: number;
    buildRange: number;
    attackRange: number;
  };
  sprite: {
    path: string;
    width: number;
    height: number;
  };
  collider: ColliderConfig;
  inventory: {
    size: number;
  };
}
