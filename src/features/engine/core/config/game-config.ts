export const BLOCK_SIZE = 64; 

export const WORLD_MAX_BLOCKS = 15;
export const WORLD_WIDTH = WORLD_MAX_BLOCKS * BLOCK_SIZE;
export const WORLD_HEIGHT = WORLD_MAX_BLOCKS * BLOCK_SIZE;

export const CHARACTER_WIDTH = 64;
export const CHARACTER_HEIGHT = 64;

export const CAMERA_ZOOM = 1;
export const CAMERA_SMOOTHING = 0.1;

export const GRAVITY = 0.25;
export const MAX_FALL_SPEED = 10;

export enum LayerType {
  BACKGROUND = "background", // Не взаимодействует
  FOREGROUND = "foreground", // Имеет коллизию
  ITEMS      = "items",      // Предметы
  CHARACTER  = "character",  // Игрок
  TEXT       = "text",       // Текст
  EFFECTS    = "effects",    // Эффекты
}

export const RARITY = {
  COMMON: "common",
  UNCOMMON: "uncommon",
  RARE: "rare",
  EPIC: "epic",
  LEGENDARY: "legendary",
} as const;
