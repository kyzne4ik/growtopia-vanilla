/**
 * type Item = {
 *    id: number, // id-предмета в инвентаре
 *    type: string, // тип предмета
 * };
 * type Inventory = Item[];
 */

import { blocksConfig } from "../../../shared/config/blocks";

/**
 * Хранилище инвентаря пользователя
 */
export class InventoryRepository {
  constructor(size = 14) {
    this.nextItem = 0;
    this.size = size;
    this.slots = [];
    this.currentItem = null;
    this.listeners = [];
    this.isOpen = false;
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners.filter((cb) => listener !== cb);
    };
  }

  notify() {
    this.listeners.forEach((listener) => listener());
  }

  setCurrentItem(item) {
    this.currentItem = item;
  }

  /**
   * Найти предмет в инвентаре
   * @param slotIndex
   * type slotIndex = number;
   */
  getItem(slotIndex) {
    if (slotIndex < 0 || slotIndex >= this.size) {
      console.warn(`Слот - ${slotIndex} вне диапазона`);
      return null;
    }
    const slot = this.slots[slotIndex];

    const block = blocksConfig[slot.type];
    return { ...slot, ...block };
  }

  /**
   * Добавить предмет в инвентарь
   * @param item - type Omit<Item, 'id'>;
   */
  addItem(item) {
    if (item.id < 0 || item.id >= this.size) {
      console.warn(`Слот - ${slotIndex} вне диапазона`);
      return false;
    }
    this.slots.push({
      id: this.nextItem,
      ...item,
    });

    this.notify();

    this.nextItem++;
  }

  /**
   * Поменять предмет в инвентаре
   * @param item - type Item
   */
  setItem(item) {
    if (item.id < 0 || item.id >= this.size) {
      console.warn(`Слот - ${slotIndex} вне диапазона`);
      return false;
    }
    this.slots[item.id] = item;
    this.notify();
  }

  /**
   * Удалить предмет из инвентаря
   * @param id
   * type id = number;
   */
  removeItem(id) {
    const slot = this.slots[id];
    if (!slot) {
      return null;
    }
    this.slots[id] = null;
    this.notify();
  }

  /**
   * Посмотреть весь инвентарь
   * @return Inventory
   */
  getInventory() {
    return this.slots.map((slot) => {
      const item = blocksConfig[slot.type];
      if (!item) return null;
      return { ...slot, ...item };
    });
  }

  clearInventory() {
    this.slots = new Array(this.size).fill(null);
    this.notify();
  }
}
