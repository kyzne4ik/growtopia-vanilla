import { ECS } from "../base/ECS";
import { initContext2d } from "../rendering/context";
import { SceneManager } from "../scene/scene-manager";
import { TestLevel } from "./scenes/test-level";

const CANVAS = document.getElementById("canvas");

export class GameBootstrap {
  async initialize(): Promise<Game> {
    const ecs = new ECS();
    initContext2d(CANVAS as HTMLCanvasElement);

    const sceneManager = new SceneManager();

    sceneManager.register(new TestLevel(ecs));

    await sceneManager.switchTo("test-level");

    return new Game(sceneManager);
  }
}

export class Game {
  constructor(private sceneManager: SceneManager) {}

  update(delta: number): void {
    this.sceneManager.update(delta);
  }
}

export class GameLoop {
  private isRunning = false;

  constructor(private game: Game) {}

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;

    console.log("GameLoop started");
    this.loop();
  }

  stop(): void {
    if (!this.isRunning) return;

    this.isRunning = false;

    console.log("GameLoop stopped");
  }

  private loop = (): void => {
    if (!this.isRunning) return;

    this.game.update(0);
    window.requestAnimationFrame(this.loop);
  }
}
