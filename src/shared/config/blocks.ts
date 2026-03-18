export interface BlockDefinition {
  id: string; // "dirt", "stone", "wood"
  displayName: string; // "Земля", "Камень", "Дерево"
  category: "foreground" | "background";

  // Прочность и ломание
  durability: number; // 100, 200, 300
  breakTime: number; // время ломания в мс
  requiredTool?: string; // "pickaxe", "axe", "shovel"

  // Рендер
  sprite: string; // "block_dirt", "block_stone"
  width: number; // 32
  height: number; // 32

  // Физика
  hasCollider: boolean; // true для foreground
  colliderShape: "box" | "circle"; // форма коллайдера

  // Выпадение
  drop?: string; // itemId что выпадает
  dropMin: number; // минимальное количество
  dropMax: number; // максимальное количество
  alwaysDrop: boolean; // всегда ли выпадает

  // Дополнительные свойства
  flammable?: boolean; // горит ли
  transparent?: boolean; // прозрачный ли
  emitsLight?: boolean; // излучает свет
  lightLevel?: number; // уровень света (0-15)

  // Для растений/специальных блоков
  growable?: boolean; // растёт ли
  growthStages?: number; // стадии роста
  growthTime?: number; // время роста

  // Для жидкости
  liquid?: boolean; // жидкость ли
  viscosity?: number; // вязкость

  // Для функциональных блоков
  functional?: boolean; // функциональный блок
  inventorySize?: number; // размер инвентаря (сундук)
  fuelTime?: number; // время горения (печь)
}

export const BLOCKS: Record<string, BlockDefinition> = {
  // === ОСНОВНЫЕ БЛОКИ ===
  dirt: {
    id: "dirt",
    displayName: "Земля",
    category: "foreground",
    durability: 100,
    breakTime: 500,
    requiredTool: "shovel",
    sprite: "block_dirt",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "dirt_block",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
  },
  stone: {
    id: "stone",
    displayName: "Камень",
    category: "foreground",
    durability: 200,
    breakTime: 1500,
    requiredTool: "pickaxe",
    sprite: "block_stone",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "stone_block",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
  },
  grass: {
    id: "grass",
    displayName: "Трава",
    category: "foreground",
    durability: 80,
    breakTime: 400,
    requiredTool: "shovel",
    sprite: "block_grass",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "dirt_block", // трава выпадает как земля
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
  },
  // === ДЕРЕВО ===
  wood: {
    id: "wood",
    displayName: "Дерево",
    category: "foreground",
    durability: 150,
    breakTime: 1000,
    requiredTool: "axe",
    sprite: "block_wood",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "wood_log",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
    flammable: true,
  },
  leaves: {
    id: "leaves",
    displayName: "Листья",
    category: "foreground",
    durability: 50,
    breakTime: 200,
    sprite: "block_leaves",
    width: 32,
    height: 32,
    hasCollider: false, // можно проходить сквозь
    colliderShape: "box",
    drop: "sapling",
    dropMin: 0,
    dropMax: 1,
    alwaysDrop: false, // шанс выпадения
    transparent: true,
    flammable: true,
  },
  // === РУДЫ ===
  iron_ore: {
    id: "iron_ore",
    displayName: "Железная руда",
    category: "foreground",
    durability: 300,
    breakTime: 3000,
    requiredTool: "pickaxe",
    sprite: "block_iron_ore",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "raw_iron",
    dropMin: 3,
    dropMax: 5,
    alwaysDrop: true,
  },
  diamond_ore: {
    id: "diamond_ore",
    displayName: "Алмазная руда",
    category: "foreground",
    durability: 500,
    breakTime: 5000,
    requiredTool: "pickaxe",
    sprite: "block_diamond_ore",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "diamond",
    dropMin: 1,
    dropMax: 3,
    alwaysDrop: true,
  },
  // === ФОНОВЫЕ БЛОКИ ===
  cave_wall: {
    id: "cave_wall",
    displayName: "Стена пещеры",
    category: "background",
    durability: Infinity, // не ломается
    breakTime: 0,
    sprite: "block_cave",
    width: 32,
    height: 32,
    hasCollider: false,
    colliderShape: "box",
    dropMax: 0,
    dropMin: 0,
    drop: undefined,
    alwaysDrop: false,
  },
  // === СПЕЦИАЛЬНЫЕ БЛОКИ ===
  glass: {
    id: "glass",
    displayName: "Стекло",
    category: "foreground",
    durability: 50,
    breakTime: 300,
    sprite: "block_glass",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: undefined, // стекло не выпадает
    dropMin: 0,
    dropMax: 0,
    alwaysDrop: false,
    transparent: true,
  },
  torch: {
    id: "torch",
    displayName: "Факел",
    category: "foreground",
    durability: 50,
    breakTime: 100,
    sprite: "block_torch",
    width: 16,
    height: 32,
    hasCollider: false,
    colliderShape: "box",
    drop: "torch",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
    emitsLight: true,
    lightLevel: 12,
  },
  // === ФУНКЦИОНАЛЬНЫЕ БЛОКИ ===
  chest: {
    id: "chest",
    displayName: "Сундук",
    category: "foreground",
    durability: 150,
    breakTime: 1000,
    sprite: "block_chest",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "chest",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
    functional: true,
    inventorySize: 27,
  },
  furnace: {
    id: "furnace",
    displayName: "Печь",
    category: "foreground",
    durability: 200,
    breakTime: 1500,
    requiredTool: "pickaxe",
    sprite: "block_furnace",
    width: 32,
    height: 32,
    hasCollider: true,
    colliderShape: "box",
    drop: "furnace",
    dropMin: 1,
    dropMax: 1,
    alwaysDrop: true,
    functional: true,
    fuelTime: 8000,
  },
};

export function getBlockDefinition(blockId: string): BlockDefinition {
  const def = BLOCKS[blockId];
  if (!def) {
    throw new Error(`Block definition not found: ${blockId}`);
  }
  return { ...def };
}

export function getBlockSprite(blockId: string): string {
  return BLOCKS[blockId]?.sprite || `block_${blockId}`;
}

export function isForegroundBlock(blockId: string): boolean {
  return BLOCKS[blockId]?.category === "foreground";
}

export function isBackgroundBlock(blockId: string): boolean {
  return BLOCKS[blockId]?.category === "background";
}
