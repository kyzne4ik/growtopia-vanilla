import { Component } from "~features/engine/core/base/ECS";

type ColliderShape =
  | { type: "box"; width: number; height: number }
  | { type: "circle"; radius: number };

export class Collider extends Component {
  constructor(public shape: ColliderShape) {
    super();
  }
}
