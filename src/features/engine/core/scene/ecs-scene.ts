import { ECS, Entity, System } from "~features/engine/core/base/ECS";

export interface Scene {
  readonly id: string;
  readonly name: string;

  // activate(): void;
  load(): Promise<void>;
  update(delta: number): void;
  // deactivate(): void;
  unload(): Promise<void>;
}

export interface ECSScene extends Scene {
  readonly world: ECS;
  readonly entities: Entity[];
  readonly systems: System[];

  registerSystems(): void;
  createWorld(): void;
}
