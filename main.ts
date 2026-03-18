import {
  GameBootstrap,
  GameLoop,
} from "~features/engine/core/game/game-bootstrap";

async function main() {
  const bootstrap = new GameBootstrap();
  const game = await bootstrap.initialize();

  const gameLoop = new GameLoop(game);

  gameLoop.start();
}

document.addEventListener("DOMContentLoaded", main);
