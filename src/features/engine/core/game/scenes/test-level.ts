import { ECSScene } from "~features/engine/core/scene/ecs-scene";
import { ECS, Entity, System } from "~features/engine/core/base/ECS";
import { EntityFactory } from "~features/engine/core/entities/entity-factory";
import { BlockBuilder } from "~features/engine/core/entities/builders/block-builder";
import { ItemBuilder } from "~features/engine/core/entities/builders/item-builder";
import { PlayerBuilder } from "~features/engine/core/entities/builders/player-builder";
import { LayerService } from "~features/engine/core/services/layer-service";
import { MainPlayerTag } from "~features/engine/core/components/tags/main-player-tag";
import { CameraFollowTag } from "~features/engine/core/components/tags/camera-follow-tag";
import { MouseEventSystem } from "~features/engine/core/systems/core/mouse-event-system";
import { BlockBreakingSystem } from "~features/engine/core/systems/gameplay/block-system/block-breaking-system";
import { RenderManagerSystem } from "~features/engine/core/systems/rendering/base/render-manager-system";
import { PhysicsSystem } from "~features/engine/core/systems/physics/physics-system";
import { GravitySystem } from "~features/engine/core/systems/physics/gravity-system";
import { PlayerMovementSystem } from "~features/engine/core/systems/gameplay/player-system/player-movement-system";
import { CollisionSystem } from "~features/engine/core/systems/physics/collision-system";
import { WORLD_MAX_BLOCKS } from "~features/engine/core/config/game-config";
import { BlockEvent } from "../../events/components/block-event";
import { blockPresetRegistry } from "../../config/presets";

export class TestLevel implements ECSScene {
  readonly id = "test-level";
  readonly name = "Тестовый уровень";

  readonly world: ECS;
  readonly entities: Entity[] = [];
  readonly systems: System[] = [];

  readonly layerService: LayerService;

  readonly blockBuilder: BlockBuilder;
  readonly itemBuilder: ItemBuilder;
  readonly playerBuilder: PlayerBuilder;
  readonly factory: EntityFactory;

  constructor(world: ECS) {
    this.world = world;
    this.layerService = new LayerService();
    this.blockBuilder = new BlockBuilder(this.world, this.layerService);
    this.itemBuilder = new ItemBuilder(this.world);
    this.playerBuilder = new PlayerBuilder(this.world);
    this.factory = new EntityFactory(
      this.world,
      this.blockBuilder,
      this.itemBuilder,
      this.playerBuilder,
    );
  }

  registerSystems(): void {
    this.systems.push(
      new MouseEventSystem(),
      new PlayerMovementSystem(),
      new CollisionSystem(),
      new PhysicsSystem(),
      new GravitySystem(),
      new BlockBreakingSystem(),
      new RenderManagerSystem(),
    );

    this.systems.forEach((system) => {
      this.world.addSystem(system);
    });
  }

  async createWorld(): Promise<void> {
    await this.factory.createBlock("dirt", 0, 4);
    await this.factory.createBlock("dirt", 1, 4);
    await this.factory.createBlock("dirt", 2, 4);
    await this.factory.createBlock("dirt", 2, 5);
    await this.factory.createBlock("dirt", 3, 4);
    await this.factory.createWall(0, 8, 12, 1, "dirt");
    await this.factory.createWall(
      0,
      WORLD_MAX_BLOCKS,
      WORLD_MAX_BLOCKS,
      1,
      "dirt",
    );
    await this.factory.createWall(
      WORLD_MAX_BLOCKS,
      0,
      1,
      WORLD_MAX_BLOCKS,
      "brick",
    );

    await this.createPlayer();
    // await this.createNPC();
    //
    BlockEvent.onDestroy(async (block) => {
      const presetBlock = blockPresetRegistry.getBlockById(block.blockType);

      if (!presetBlock?.drops) return;

      presetBlock.drops.forEach(async (drop) => {
        await this.factory.createItemFromBlock(block.entityId, drop.itemId);
      });
    });
  }

  public async createPlayer(): Promise<void> {
    const mainPlayer = await this.factory.createPlayer(100, 192, "neskhak");
    this.entities.push(mainPlayer);

    this.world.addComponent(mainPlayer, new MainPlayerTag());
    this.world.addComponent(mainPlayer, new CameraFollowTag());
  }

  public async createNPC(): Promise<void> {
    const npc = await this.factory.createNPC("muffel", 200, 200);
    this.entities.push(npc);
  }

  load(): Promise<void> {
    this.registerSystems();
    this.createWorld();
    return Promise.resolve();
  }

  update(delta: number): void {
    this.world.update(delta);
  }

  unload(): Promise<void> {
    this.systems.forEach((system) => {
      this.world.deleteSystem(system);
    });

    this.entities.forEach((entity) => {
      this.world.destroyEntity(entity);
    });

    return Promise.resolve();
  }
}
