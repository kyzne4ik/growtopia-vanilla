import { LayerType } from "../config/game-config";

type BlockCategory = "foreground" | "background";

export class LayerService {
  constructor() {}

  getLayer(category: BlockCategory): LayerType {
    return category === "foreground"
      ? LayerType.FOREGROUND
      : LayerType.BACKGROUND;
  }
}
