class Context2d {
  public canvas: HTMLCanvasElement;
  public ctx: CanvasRenderingContext2D;

  constructor(canvasEl: HTMLCanvasElement) {
    this.canvas = canvasEl;
    const context = canvasEl.getContext("2d");
    if (!context) throw new Error("2d-context not supported");
    this.ctx = context;
    // Любовное письмо Никиточке сюси муси пуси чмоки чмоки тю тю тю тю тю тю тю

    this.resizeCanvas();
    window.addEventListener("resize", () => {
      this.resizeCanvas();
    });
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }
}

let ctx: Context2d | null = null;

export function initContext2d(canvasEl: HTMLCanvasElement) {
  if (!ctx) {
    ctx = new Context2d(canvasEl);
  } else {
    ctx.canvas = canvasEl;
    ctx.resizeCanvas();
  }
}

export function getContext2d() {
  if (!ctx) throw new Error("Context2d not initialized");
  return ctx;
}

export function clearContext2d() {
  ctx = null;
}
