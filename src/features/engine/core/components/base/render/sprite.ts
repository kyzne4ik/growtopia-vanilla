import { Component } from "~features/engine/core/base/ECS";

export class Sprite extends Component {
  constructor(
    public image: HTMLImageElement,
    public visualSize: { w: number; h: number },
    // public sourceRect?: Rectangle, // Для спрайт-листов
    // public tint?: string, // HEX цвет для окрашивания
    public opacity: number = 1.0,
  ) {
    super();
  }
}
