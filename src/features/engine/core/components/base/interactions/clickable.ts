import { Component } from "~features/engine/core/base/ECS";

export class Clickable extends Component {
  public isClicked = false;
  public onClick?: () => void;

  constructor(
    public button: "right" | "left",
    options?: { onClick?: () => void },
  ) {
    super();
    if (options?.onClick) {
      this.onClick = options.onClick;
    }
  }

  togglePressed() {
    this.isClicked = !this.isClicked;
  }

  isWithinBounds(
    clientX: number,
    clientY: number,
    x: number,
    y: number,
    width: number,
    height: number,
  ) {
    return (
      clientX >= x &&
      clientX <= x + width &&
      clientY >= y &&
      clientY <= y + height
    );
  }
}
