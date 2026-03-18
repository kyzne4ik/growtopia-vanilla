import { Component } from "~features/engine/core/base/ECS";

export class BlockActor extends Component {
  constructor(
    public readonly blockType: string, // "dirt", "stone", "wood"
    public readonly category: "foreground" | "background",
  ) {
    super();
  }
}
