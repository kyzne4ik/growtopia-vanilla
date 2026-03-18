export interface ItemDefinition {
  id: string;                    // "dirt_block", "raw_iron", "wooden_pickaxe"
  displayName: string;           // "Блок земли", "Железная руда"
  
  // Основные свойства
  maxStack: number;              // 64, 16, 1
  sprite: string;                // "item_dirt", "item_iron"
  width: number;                 // 16, 24, 32
  height: number;                // 16, 24, 32
  
  // Тип предмета
  type: "block" | "consumable" | "tool" | "weapon" | "armor" | "material";
  subType?: string;              // "food", "potion", "pickaxe", "sword"
  
  // Для блоков
  placeable?: boolean;           // можно ли разместить
  placesBlock?: string;          // какой блок создаёт
  
  // Для инструментов/оружия
  durability?: number;           // прочность инструмента
  damage?: number;               // урон оружия
  miningSpeed?: number;          // скорость копания
  miningLevel?: number;          // уровень добычи (1-wood, 3-diamond)
  
  // Для расходников
  consumable?: boolean;          // можно использовать
  effect?: string;               // эффект при использовании
  effectDuration?: number;       // длительность эффекта
  healAmount?: number;           // сколько восстанавливает
  
  // Для брони
  armor?: number;                // защита
  armorType?: "helmet" | "chestplate" | "leggings" | "boots";
  
  // Редкость
  rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
  
  // Цена/ценность
  value: number;                 // стоимость в валюте
  
  // Дополнительные свойства
  flammable?: boolean;           // горит ли
  enchantable?: boolean;         // можно зачаровать
  repairMaterial?: string;       // материал для починки
}

export const ITEMS: Record<string, ItemDefinition> = {
  // === БЛОКИ ===
  dirt_block: {
    id: "dirt_block",
    displayName: "Блок земли",
    maxStack: 64,
    sprite: "item_dirt",
    width: 16,
    height: 16,
    type: "block",
    placeable: true,
    placesBlock: "dirt",
    rarity: "common",
    value: 1
  },
  
  stone_block: {
    id: "stone_block",
    displayName: "Блок камня",
    maxStack: 64,
    sprite: "item_stone",
    width: 16,
    height: 16,
    type: "block",
    placeable: true,
    placesBlock: "stone",
    rarity: "common",
    value: 2
  },
  
  wood_planks: {
    id: "wood_planks",
    displayName: "Доски",
    maxStack: 64,
    sprite: "item_wood_planks",
    width: 16,
    height: 16,
    type: "block",
    placeable: true,
    placesBlock: "wood_planks",
    rarity: "common",
    value: 3,
    flammable: true
  },
  
  glass_block: {
    id: "glass_block",
    displayName: "Стеклянный блок",
    maxStack: 64,
    sprite: "item_glass",
    width: 16,
    height: 16,
    type: "block",
    placeable: true,
    placesBlock: "glass",
    rarity: "uncommon",
    value: 10
  },
  
  // === РУДЫ И МАТЕРИАЛЫ ===
  raw_iron: {
    id: "raw_iron",
    displayName: "Железная руда",
    maxStack: 32,
    sprite: "item_iron_ore",
    width: 16,
    height: 16,
    type: "material",
    rarity: "uncommon",
    value: 25
  },
  
  iron_ingot: {
    id: "iron_ingot",
    displayName: "Железный слиток",
    maxStack: 64,
    sprite: "item_iron_ingot",
    width: 16,
    height: 16,
    type: "material",
    rarity: "uncommon",
    value: 50
  },
  
  diamond: {
    id: "diamond",
    displayName: "Алмаз",
    maxStack: 16,
    sprite: "item_diamond",
    width: 16,
    height: 16,
    type: "material",
    rarity: "rare",
    value: 500
  },
  
  // === ИНСТРУМЕНТЫ ===
  wooden_pickaxe: {
    id: "wooden_pickaxe",
    displayName: "Деревянная кирка",
    maxStack: 1,
    sprite: "item_wooden_pickaxe",
    width: 32,
    height: 32,
    type: "tool",
    subType: "pickaxe",
    durability: 60,
    miningSpeed: 2.0,
    miningLevel: 1,
    rarity: "common",
    value: 20,
    flammable: true
  },
  
  stone_pickaxe: {
    id: "stone_pickaxe",
    displayName: "Каменная кирка",
    maxStack: 1,
    sprite: "item_stone_pickaxe",
    width: 32,
    height: 32,
    type: "tool",
    subType: "pickaxe",
    durability: 132,
    miningSpeed: 4.0,
    miningLevel: 2,
    rarity: "common",
    value: 50
  },
  
  iron_pickaxe: {
    id: "iron_pickaxe",
    displayName: "Железная кирка",
    maxStack: 1,
    sprite: "item_iron_pickaxe",
    width: 32,
    height: 32,
    type: "tool",
    subType: "pickaxe",
    durability: 251,
    miningSpeed: 6.0,
    miningLevel: 3,
    rarity: "uncommon",
    value: 200,
    enchantable: true
  },
  
  diamond_pickaxe: {
    id: "diamond_pickaxe",
    displayName: "Алмазная кирка",
    maxStack: 1,
    sprite: "item_diamond_pickaxe",
    width: 32,
    height: 32,
    type: "tool",
    subType: "pickaxe",
    durability: 1562,
    miningSpeed: 8.0,
    miningLevel: 4,
    rarity: "rare",
    value: 1500,
    enchantable: true
  },
  
  // === РАСХОДНИКИ ===
  apple: {
    id: "apple",
    displayName: "Яблоко",
    maxStack: 64,
    sprite: "item_apple",
    width: 16,
    height: 16,
    type: "consumable",
    subType: "food",
    consumable: true,
    healAmount: 4,
    rarity: "common",
    value: 5
  },
  
  bread: {
    id: "bread",
    displayName: "Хлеб",
    maxStack: 64,
    sprite: "item_bread",
    width: 16,
    height: 16,
    type: "consumable",
    subType: "food",
    consumable: true,
    healAmount: 8,
    rarity: "common",
    value: 10
  },
  
  health_potion: {
    id: "health_potion",
    displayName: "Зелье здоровья",
    maxStack: 16,
    sprite: "item_health_potion",
    width: 16,
    height: 24,
    type: "consumable",
    subType: "potion",
    consumable: true,
    effect: "heal",
    healAmount: 20,
    rarity: "uncommon",
    value: 100
  },
  
  // === ФУНКЦИОНАЛЬНЫЕ ПРЕДМЕТЫ ===
  chest: {
    id: "chest",
    displayName: "Сундук",
    maxStack: 16,
    sprite: "item_chest",
    width: 24,
    height: 24,
    type: "block",
    placeable: true,
    placesBlock: "chest",
    rarity: "common",
    value: 30
  },
  
  furnace: {
    id: "furnace",
    displayName: "Печь",
    maxStack: 16,
    sprite: "item_furnace",
    width: 24,
    height: 24,
    type: "block",
    placeable: true,
    placesBlock: "furnace",
    rarity: "common",
    value: 80
  },
  
  torch: {
    id: "torch",
    displayName: "Факел",
    maxStack: 64,
    sprite: "item_torch",
    width: 16,
    height: 32,
    type: "block",
    placeable: true,
    placesBlock: "torch",
    rarity: "common",
    value: 5,
    flammable: true
  },
  
  // === СПЕЦИАЛЬНЫЕ ===
  sapling: {
    id: "sapling",
    displayName: "Саженец",
    maxStack: 64,
    sprite: "item_sapling",
    width: 16,
    height: 16,
    type: "block",
    placeable: true,
    placesBlock: "sapling",
    rarity: "common",
    value: 15
  },
  
  egg: {
    id: "egg",
    displayName: "Яйцо",
    maxStack: 16,
    sprite: "item_egg",
    width: 16,
    height: 16,
    type: "consumable",
    rarity: "common",
    value: 5
  }
};

// Хелпер функции
export function getItemDefinition(itemId: string): ItemDefinition {
  const def = ITEMS[itemId];
  if (!def) {
    throw new Error(`Item definition not found: ${itemId}`);
  }
  return { ...def }; // возвращаем копию
}

export function getItemSprite(itemId: string): string {
  return ITEMS[itemId]?.sprite || `item_${itemId}`;
}

export function isPlaceableItem(itemId: string): boolean {
  return ITEMS[itemId]?.placeable || false;
}

export function getPlacedBlockId(itemId: string): string | undefined {
  return ITEMS[itemId]?.placesBlock;
}

export function getItemValue(itemId: string, quantity: number = 1): number {
  const def = ITEMS[itemId];
  if (!def) return 0;
  return def.value * quantity;
}