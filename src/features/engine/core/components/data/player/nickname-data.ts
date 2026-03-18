import { Component } from "~features/engine/core/base/ECS";

/*
 * Оставляем *-data , потому что в будущем у игрока может появится приписка,
 * например, "Legendary kyzne4ik".
 */

// TODO: Убрать default-params
export class NicknameData extends Component {
  constructor(
    public nickname: string = "Player",
    public fontFamily: string = "Verdana",
    public fontSize: number = 14,
    public strokeStyle: string = "black",
    public fillStyle: string = "black",
  ) {
    super();
  }
}
