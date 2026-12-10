"use strict";

buttons.forEach((button) =>
  button.addEventListener("click", () => play(Number(button.dataset.move))),
);
document.addEventListener("keydown", (event) => {
  if (
    !event.repeat &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    /^[123]$/.test(event.key)
  )
    play(Number(event.key) - 1);
});
get("reset").addEventListener("click", reset);
reset();
