import { InventoryRepository } from "./inventory.repository";

let inventoryRepository = null;

export const useInventory = () => {
  if (!inventoryRepository) {
    inventoryRepository = new InventoryRepository();
  }
  return inventoryRepository;
};
