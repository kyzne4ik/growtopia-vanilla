import { System } from "../base/ECS";
import { Block } from "../components/block";
import { getContext2d } from "../rendering/Context";
import { Collider } from "../components/base/collider";
import { blocksConfig } from "~shared/config/blocks";
import { Entity } from "../base/ECS";

function renderShadow(
  ctx: CanvasRenderingContext2D,
  pos: { x: number; y: number },
  blockSizeX: number,
  blockSizeY: number,
) {
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.5)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = -4;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "rgba(50, 50, 50, 0.4)";
  ctx.fillRect(pos.x, pos.y, blockSizeX, blockSizeY);
  ctx.restore();
}

function renderAggregate(
  ctx: CanvasRenderingContext2D,
  pos: { x: number; y: number },
  blockSizeX: number,
  blockSizeY: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.fillRect(pos.x, pos.y, blockSizeX, blockSizeY);

  ctx.strokeStyle = "brown";
  ctx.lineWidth = 2;
  ctx.strokeRect(pos.x, pos.y, blockSizeX, blockSizeY);
}

export class BlockRenderSystem extends System {
  componentsRequired = new Set([Block, Collider]);

  constructor() {
    super();
    this.textures = {};
    this.loadTextures();
  }

  loadTextures() {
    for (let [blockType, config] of Object.entries(blocksConfig)) {
      const img = new Image();
      img.onload = () => {
        this.textures[blockType] = img;
      };
      img.onerror = () => {
        console.error("Ошибка загрузки текстуры: ", config.icon);
      };
      img.src = config.icon;
    }
  }

  update(entities: Set<Entity>) {
    const { ctx } = getContext2d();

    for (let entity of entities) {
      const block = this.ecs.getComponents(entity).get(Block);
      const blockSizeX = this.ecs.getComponents(entity).get(Collider).width;
      const blockSizeY = this.ecs.getComponents(entity).get(Collider).height;

      const x = block.gridX * blockSizeX;
      const y = block.gridY * blockSizeY;

      renderShadow(ctx, { x, y }, blockSizeX, blockSizeY);
    }

    for (let entity of entities) {
      const block = this.ecs.getComponents(entity).get(Block);
      const blockSizeX = this.ecs.getComponents(entity).get(Collider).width;
      const blockSizeY = this.ecs.getComponents(entity).get(Collider).height;

      const x = block.gridX * blockSizeX;
      const y = block.gridY * blockSizeY;

      const texture = this.textures[block.type];
      const config = blocksConfig[block.type];

      if (texture) {
        ctx.drawImage(texture, x, y, blockSizeX, blockSizeY);
      } else {
        renderAggregate(ctx, { x, y }, blockSizeX, blockSizeY, config.color);
      }
    }
  }
}
