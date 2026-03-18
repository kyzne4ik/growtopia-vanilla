import { Component } from "~features/engine/core/base/ECS";

export class Keyboard extends Component {
  public key = new Map();

  static instance: Keyboard | null = null;

  constructor() {
    super();

    if (Keyboard.instance) return Keyboard.instance;

    Keyboard.instance = this;

    console.info("Keyboard initialized");

    document.addEventListener("keydown", (e) => {
      this.key.set(e.key, true);
    });
    document.addEventListener("keyup", (e) => {
      this.key.set(e.key, false);
    });
  }

  isPressed(key: string): boolean {
    return this.key.get(key) || false;
  }
}
