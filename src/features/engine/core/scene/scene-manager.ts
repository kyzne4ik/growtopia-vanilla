import { Scene } from "./ecs-scene";
// import { ECS } from "~features/engine/core/base/ECS";

export class SceneManager {
  private scenes = new Map<string, Scene>();
  private currentScene: Scene | null = null;

  // constructor(private globalECS: ECS) {}

  register(scene: Scene): void {
    if (this.scenes.has(scene.id)) {
      throw new Error(`Scene already registered: ${scene.id}`);
    }
    this.scenes.set(scene.id, scene);
    console.log(`Зарегистрирована сцена: ${scene.name}`);
  }

  async switchTo(sceneId: string): Promise<void> {
    const nextScene = this.scenes.get(sceneId);
    if (!nextScene) {
      throw new Error(`Scene not found: ${sceneId}`);
    }

    console.log(
      `Переключение сцены: ${this.currentScene?.id || "none"} -> ${sceneId}`,
    );

    if (this.currentScene) {
      await this.exitCurrentScene();
    }

    await this.enterScene(nextScene);
  }

  private async exitCurrentScene(): Promise<void> {
    if (!this.currentScene) return;

    await this.currentScene.unload();

    this.currentScene = null;
  }

  private async enterScene(scene: Scene): Promise<void> {
    await scene.load();

    this.currentScene = scene;
  }

  update(delta: number): void {
    if (this.currentScene) {
      this.currentScene.update(delta);
    }
  }

  getCurrentScene(): Scene | null {
    return this.currentScene;
  }

  isCurrentScene(sceneId: string): boolean {
    return this.currentScene?.id === sceneId;
  }

  async reloadCurrentScene(): Promise<void> {
    if (!this.currentScene) return;

    const sceneId = this.currentScene.id;
    await this.switchTo(sceneId);
  }
}
