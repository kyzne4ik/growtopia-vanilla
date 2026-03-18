export type Entity = number;

export abstract class Component {}

export abstract class System {
  public abstract componentsRequired: Set<Function>;

  public abstract update(entities: Set<Entity>, delta: number): void;

  public abstract onInit(): void;

  public ecs!: ECS; // <- прокидываем в addSystem;
}

type ComponentClass<T extends Component> = new (...args: any[]) => T;

class ComponentContainer {
  private components: Map<Function, Component> = new Map();

  public add(component: Component): void {
    this.components.set(component.constructor, component);
  }

  public get<T extends Component>(
    componentClass: ComponentClass<T>,
  ): T | undefined {
    return this.components.get(componentClass) as T | undefined;
  }

  public has(componentClass: Function): boolean {
    return this.components.has(componentClass);
  }

  public hasAll(componentClasses: Iterable<Function>): boolean {
    for (let cls of componentClasses) {
      if (!this.components.has(cls)) {
        return false;
      }
    }
    return true;
  }

  public delete(componentClass: Function): void {
    this.components.delete(componentClass);
  }
}

export class ECS {
  private entities = new Map<Entity, ComponentContainer>();
  private systems = new Map<System, Set<Entity>>();

  private nextEntityID: number = 0;
  private entityToDestroy: Entity[] = [];

  addEntity(): number {
    let entity = this.nextEntityID;
    this.nextEntityID++;
    this.entities.set(entity, new ComponentContainer());
    return entity;
  }

  removeEntity(entity: Entity): void {
    this.entityToDestroy.push(entity);
  }

  getAllEntities(): Set<Entity> {
    return new Set(this.entities.keys());
  }

  addComponent(entity: Entity, component: Component): void {
    this.entities.get(entity)?.add(component);
    this.checkE(entity);
  }

  getComponents(entity: Entity): ComponentContainer | undefined {
    return this.entities.get(entity);
  }

  removeComponent(entity: Entity, componentClass: Function): void {
    this.entities.get(entity)?.delete(componentClass);
    this.checkE(entity);
  }

  addSystem(system: System): void {
    if (system.componentsRequired.size === 0) {
      console.warn("System not added: empty Components list.");
      console.warn(system);
      return;
    }

    system.ecs = this;
    system.onInit();

    this.systems.set(system, new Set());
    if (system.componentsRequired.size > 0) {
      for (let entity of this.entities.keys()) {
        this.checkES(entity, system);
      }
    }
  }

  deleteSystem(system: System): void {
    this.systems.delete(system);
  }

  update(delta: number): void {
    // console.debug("Update", this.systems);

    for (let [system, entities] of this.systems.entries()) {
      system.update(entities, delta);
    }
    while (this.entityToDestroy.length > 0) {
      const entity = this.entityToDestroy.pop();
      if (entity) {
        this.destroyEntity(entity);
      }
    }
  }

  destroyEntity(entity: Entity): void {
    this.entities.delete(entity);
    for (let entities of this.systems.values()) {
      entities.delete(entity);
    }
  }

  checkE(entity: Entity): void {
    for (let system of this.systems.keys()) {
      this.checkES(entity, system);
    }
  }

  checkES(entity: Entity, system: System): void {
    let have = this.entities.get(entity);
    let need = system.componentsRequired;

    if (have?.hasAll(need)) {
      this.systems.get(system)?.add(entity);
    } else {
      this.systems.get(system)?.delete(entity);
    }
  }
}
