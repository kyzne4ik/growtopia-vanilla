import { ECS, Entity, Component } from "~features/engine/core/base/ECS";

export const addCompIfExists = (
  ecs: ECS,
  entity: Entity,
  comp?: Component,
): void => {
  if (comp) ecs.addComponent(entity, comp);
};
