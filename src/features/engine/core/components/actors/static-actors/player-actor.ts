import { Component } from "~features/engine/core/base/ECS";

export class PlayerActor extends Component {
  constructor(
    public readonly playerType: "main" | "npc" | "enemy"
  ) {
    super();
  }
}
