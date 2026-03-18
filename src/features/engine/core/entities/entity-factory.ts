import { ECS, Entity } from "~features/engine/core/base/ECS";
import { BlockBuilder } from "./builders/block-builder";
import { ItemBuilder } from "./builders/item-builder";
import { PlayerBuilder } from "./builders/player-builder";
import { BreakableBehavior } from "~features/engine/core/components/behavior/breakable-behavior";
import {
  blockPresetRegistry,
  characterPresetRegistry,
  itemPresetRegistry,
} from "~features/engine/core/config/presets";
import { BLOCK_SIZE } from "~features/engine/core/config/game-config";
import { Position } from "~features/engine/core/components/base/transform/position";
import { InventoryData } from "~features/engine/core/components/data/player/inventory-data";
import { spriteService } from "~features/engine/core/services/sprite-service";

export class EntityFactory {
  constructor(
    private ecs: ECS,
    private blockBuilder: BlockBuilder,
    private itemBuilder: ItemBuilder,
    private playerBuilder: PlayerBuilder,
  ) {}

  async createBlock(blockId: string, x: number, y: number): Promise<Entity> {
    const config = blockPresetRegistry.getBlockById(blockId);

    if (!config) {
      throw new Error(`Block with id ${blockId} not found`);
    }

    const sprite = await spriteService.loadSprite(config?.sprite.path);

    return this.blockBuilder
      .withPosition(x * BLOCK_SIZE, y * BLOCK_SIZE)
      .withBlockActor(config.type, config.category)
      .withBlockData(config.durability)
      .withCollider(config.collider)
      .withSprite(sprite, { w: BLOCK_SIZE, h: BLOCK_SIZE })
      .withClickable("left", () => console.log("Clicked", blockId))
      .build();
  }

  async createBreakableBlock(
    blockId: string,
    x: number,
    y: number,
  ): Promise<Entity> {
    const block = await this.createBlock(blockId, x, y);

    this.ecs.addComponent(block, new BreakableBehavior());

    return block;
  }

  async createItem(
    itemId: string,
    x: number,
    y: number,
    quantity: number = 1,
  ): Promise<Entity> {
    const preset = itemPresetRegistry.getItemById(itemId);

    if (!preset) {
      throw new Error(`Item with id ${itemId} not found`);
    }

    const sprite = await spriteService.loadSprite(preset.sprite.path);

    return this.itemBuilder
      .withPosition(x, y)
      .withItemActor(preset.type, preset.rarity)
      .withItemData(
        preset.id,
        quantity,
        preset.maxStack,
        preset.displayName,
        preset.type,
      )
      .withCollider({ type: "circle", radius: 8 })
      .withRenderLayer()
      .withPickableBehavior()
      .withSprite(sprite, { w: sprite.width, h: sprite.height })
      .build();
  }

  async createItemFromBlock(
    blockEntity: Entity,
    itemId: string,
  ): Promise<Entity | null> {
    const position = this.ecs.getComponents(blockEntity)?.get(Position);
    if (!position) return null;

    return await this.createItem(itemId, position.x, position.y);
  }

  async createPlayer(
    x: number,
    y: number,
    nickname: string,
    presetId: string = "default",
  ): Promise<Entity> {
    const preset = characterPresetRegistry.getCharacterById(presetId);

    if (!preset) {
      throw new Error(`Character preset with id "${presetId}" not found`);
    }

    const sprite = await spriteService.loadSprite(preset.sprite.path);

    const player = this.playerBuilder
      .withPlayerActor("main")
      .withPosition(x, y)
      .withGroundedData(false)
      .withPlayerData(
        preset.stats.maxHealth,
        preset.stats.speed,
        preset.stats.jumpHeight,
      )
      .withNicknameData(nickname || preset.displayName)
      .withMovementData()
      .withPlayerPositionerData(
        preset.interaction.pickupRange,
        preset.interaction.buildRange,
        preset.interaction.attackRange,
      )
      .withCamera(x, y)
      .withCollider(preset.collider)
      .withVelocity()
      .withSprite(sprite, { w: preset.sprite.width, h: preset.sprite.height })
      .withKeyboard()
      .withRenderLayer()
      .build();

    return player;
  }

  async createPlayerWithInventory(
    x: number,
    y: number,
    inventorySize: number = 20,
    presetId: string = "default",
  ): Promise<Entity> {
    const player = await this.createPlayer(x, y, presetId);

    this.ecs.addComponent(player, new InventoryData(inventorySize));

    return player;
  }

  async createNPC(npcId: string, x: number, y: number): Promise<Entity> {
    const preset = characterPresetRegistry.getCharacterById(npcId);

    if (!preset) {
      throw new Error("Character preset not found");
    }

    const sprite = await spriteService.loadSprite(preset.sprite.path);

    return this.playerBuilder
      .withPlayerActor("npc")
      .withPosition(x, y)
      .withGroundedData(true)
      .withPlayerData(
        preset.stats.maxHealth,
        preset.stats.speed,
        preset.stats.jumpHeight,
      )
      .withCollider({ type: "box", width: 64, height: 64 })
      .withVelocity()
      .withSprite(sprite, { w: preset.sprite.width, h: preset.sprite.height })
      .withRenderLayer()
      .build();
  }

  async createWall(
    startX: number,
    startY: number,
    width: number,
    height: number,
    blockId: string,
  ): Promise<Entity[]> {
    const entities: Entity[] = [];

    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        const entity = await this.createBlock(blockId, startX + x, startY + y);
        entities.push(entity);
      }
    }

    return entities;
  }
}
