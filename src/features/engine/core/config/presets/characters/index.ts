import { CharacterPreset } from "./index.types";

import defaultCharacter from "./default.json";
import muffelCharacter from "./muffel.json";

export class CharacterPresetRegistry {
  private characters: Map<string, CharacterPreset> = new Map();

  public readonly CHARACTERS = this.characters;

  constructor() {
    this.registerCharacter("default", defaultCharacter as CharacterPreset);
    this.registerCharacter("muffel", muffelCharacter as CharacterPreset);
  }

  private registerCharacter(id: string, character: CharacterPreset): void {
    this.characters.set(id, character);
  }

  public getCharacterById(id: string): CharacterPreset | undefined {
    return this.characters.get(id);
  }
}

export const characterPresetRegistry = new CharacterPresetRegistry();
