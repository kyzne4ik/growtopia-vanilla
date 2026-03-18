import { System } from "../../base/ECS";
import { Position } from "../components/Position";
import { Positioner } from "../components/Positioner";
import { getContext2d } from "../rendering/Context";
import { Block } from "../components/Block";
import { Collider } from "../components/Collider";
import { useInventory } from "../../../../../entities/inventory/model/use-inventory";
import { BuildMode } from "../components/BuildMode.js";
import { Camera } from "../components/Camera.js";

export class BlockPlacementSystem extends System {
  componentsRequired = new Set([Position, Positioner]);

  constructor() {
    super();
    this.blockSize = 64;
    this.inventory = useInventory();
  }

  onInit() {
    const { canvas } = getContext2d();
    canvas.addEventListener("click", (e) => {
      e.preventDefault();
      this.handleClick(e);
    });
  }

  handleClick(e) {
    const { cameraX, cameraY } = this.getCameraPosition();

    const gridX = Math.floor((e.clientX + cameraX) / this.blockSize);
    const gridY = Math.floor((e.clientY + cameraY) / this.blockSize);

    if (this.inPositioner(gridX, gridY)) {
      console.log("place-block", gridX, gridY);

      this.placeBlock(gridX, gridY);
    }
  }

  getCameraPosition() {
    const entities = this.ecs.getAllEntities();

    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);

      if (comps.has(Camera)) {
        const camera = comps.get(Camera);
        return { cameraX: camera.x, cameraY: camera.y };
      }
    }
    return { cameraX: 0, cameraY: 0 };
  }

  inPositioner(gridX, gridY) {
    const entities = this.ecs.getAllEntities();

    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);

      if (comps.has(Position) && comps.has(Positioner)) {
        const pos = comps.get(Position);
        const positioner = comps.get(Positioner);
        const { buildMode } = comps.get(BuildMode);

        if (!buildMode) return false;

        const playerGridX = Math.floor(pos.x / this.blockSize);
        const playerGridY = Math.floor(pos.y / this.blockSize);

        if (playerGridX === gridX && playerGridY === gridY) return false;

        const dx_start = playerGridX - positioner.range;
        const dy_start = playerGridY - positioner.range;

        const dx_end = playerGridX + positioner.range;
        const dy_end = playerGridY + positioner.range;

        return (
          gridX <= dx_end &&
          gridX >= dx_start &&
          gridY <= dy_end &&
          gridY >= dy_start
        );
      }
    }
  }

  placeBlock(gridX, gridY) {
    const { currentItem } = this.inventory;

    if (currentItem === null) return alert("вы не выбрали блок");

    const block = this.ecs.addEntity();

    if (this.findBlockEntity(gridX, gridY)) return;

    this.ecs.addComponent(block, new Collider(this.blockSize, this.blockSize));
    this.ecs.addComponent(block, new Block(gridX, gridY, currentItem.type));
  }

  findBlockEntity(gridX, gridY) {
    const entities = this.ecs.getAllEntities();

    for (let entity of entities) {
      const comps = this.ecs.getComponents(entity);

      if (comps.has(Block)) {
        const block = comps.get(Block);

        if (block.gridX === gridX && block.gridY === gridY) {
          return entity;
        }
      }
    }
  }
}
