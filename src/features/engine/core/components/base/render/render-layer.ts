import { Component } from "~features/engine/core/base/ECS";
import { LayerType } from "~features/engine/core/config/game-config";

export class RenderLayer extends Component {
  constructor(public layer: LayerType) {
    super();
  }
}
