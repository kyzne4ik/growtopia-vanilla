export class SpriteService {
  private cache = new Map<string, HTMLImageElement>();

  async loadSprite(url: string): Promise<HTMLImageElement> {
    if (this.cache.has(url)) {
      return this.cache.get(url)!;
    }

    const image = new Image();
    image.src = url;

    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
    });

    this.cache.set(url, image);
    return image;
  }

  async preload(sprites: string[]) {
    await Promise.all(sprites.map((sprite) => this.loadSprite(sprite)));
  }
}

export const spriteService = new SpriteService();
