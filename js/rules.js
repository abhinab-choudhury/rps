"use strict";
const hands = ["✊", "✋", "✌️"];
const names = ["Rock", "Paper", "Scissors"];

function roundOutcome(move, opponent) {
  return (move - opponent + 3) % 3;
}
