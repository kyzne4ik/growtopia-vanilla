import { System } from "../base/ECS";
import { getContext2d } from "../rendering/Context";
import { blocksConfig } from "../../../../shared/config/blocks";
import { Item } from "../components/Item.js";
import { Pickable } from "../components/Pickable.js";
import { Position } from "../components/Position.js";

export class ItemRenderSystem extends System {
  componentsRequired = new Set([Item, Pickable, Position]);

  constructor() {
    super();
    this.textures = {};
    this.loadTextures();
    this.itemSize = 32;

    this.time = 0;
    this.offset = 5;

    this.speed = 0.05;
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

  update(entities) {
    const { ctx } = getContext2d();

    this.time += this.speed;

    for (let entity of entities) {
      const item = this.ecs.getComponents(entity).get(Item);
      const itemPos = this.ecs.getComponents(entity).get(Position);

      const itemPosX = itemPos.x + this.itemSize / 2;
      const itemPosY = itemPos.y + this.itemSize / 2;

      const texture = this.textures[item.type];
      const config = blocksConfig[item.type];

      const offset = Math.sin(this.time) * this.offset;

      if (texture) {
        ctx.drawImage(
          texture,
          itemPosX,
          itemPosY + offset,
          this.itemSize,
          this.itemSize,
        );
      } else {
        ctx.fillStyle = config.color;
        ctx.fillRect(itemPosX, itemPosY, this.itemSize, this.itemSize);

        ctx.strokeStyle = "brown";
        ctx.lineWidth = 2;
        ctx.strokeRect(itemPosX, itemPosY, this.itemSize, this.itemSize);
      }
    }
  }
}
