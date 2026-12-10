"use strict";

function animateThrow(handElements) {
  const duration = matchMedia("(prefers-reduced-motion: reduce)").matches
    ? 0
    : 480;
  for (const hand of handElements) {
    hand.textContent = hands[0];
    if (duration)
      hand.animate(
        [
          { transform: "translateY(0)" },
          { transform: "translateY(-14px) rotate(-7deg)" },
          { transform: "translateY(0)" },
        ],
        { duration: duration / 2, iterations: 2 },
      );
  }
  return duration;
}
