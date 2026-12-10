"use strict";
const get = (id) => document.getElementById(id);
const buttons = [...document.querySelectorAll("[data-move]")];
let playerScore, cpuScore, round, timer;
function lockMoves(locked) {
  buttons.forEach((button) => {
    button.disabled = locked;
  });
}
function reset() {
  clearTimeout(timer);
  playerScore = cpuScore = 0;
  round = 1;
  get("playerScore").textContent = get("cpuScore").textContent = "0";
  get("player").textContent = get("cpu").textContent = hands[0];
  get("round").textContent = "ROUND 01";
  get("message").textContent = "Choose your opening throw.";
  get("reset").textContent = "↻ Restart match";
  lockMoves(false);
}
function play(move) {
  if (buttons[move].disabled) return;
  lockMoves(true);
  const opponent = Math.floor(Math.random() * 3);
  get("round").textContent = "ROUND " + String(round++).padStart(2, "0");
  get("message").textContent = "Throwing…";
  const duration = animateThrow([get("player"), get("cpu")]);
  timer = setTimeout(() => {
    get("player").textContent = hands[move];
    get("cpu").textContent = hands[opponent];
    const outcome = roundOutcome(move, opponent);
    if (outcome === 1) playerScore++;
    if (outcome === 2) cpuScore++;
    get("playerScore").textContent = playerScore;
    get("cpuScore").textContent = cpuScore;
    const finished = Math.max(playerScore, cpuScore) === 5;
    const result = finished
      ? playerScore === 5
        ? "You win the match!"
        : "CPU wins the match."
      : ["Draw.", "You win!", "CPU wins."][outcome];
    get("message").textContent =
      names[move] + " vs " + names[opponent] + " · " + result;
    lockMoves(finished);
    if (finished) {
      get("reset").textContent = "↻ Play again";
      get("reset").focus();
    }
  }, duration);
}
