# Throwdown — Rock Paper Scissors

A solo arcade game of Rock Paper Scissors against the computer. First player to 5 wins the match.

## How to play

- Click **Rock**, **Paper**, or **Scissors** — or press `1`, `2`, `3` on your keyboard.
- Rock crushes scissors · Paper covers rock · Scissors cut paper.
- Use **Restart match** (or **Play again** after a match ends) to reset the score.

## Run locally

No build step or dependencies — it's plain HTML, CSS, and JavaScript.

Open `index.html` directly in a browser, or serve the project root:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

```
.
├── index.html          # Page markup
├── css/
│   ├── game.css        # Base layout and typography
│   └── arena.css       # Arena, scoreboard, and move buttons
├── js/
│   ├── rules.js        # Moves and round-outcome logic
│   ├── animation.js    # Throw animation (respects prefers-reduced-motion)
│   ├── game.js         # Match state, scoring, and round flow
│   └── controls.js     # Click / keyboard controls and reset wiring
└── docs/
    ├── report/         # Final minor project report (PDF + mapped DOCX)
    └── templates/      # Report templates used to prepare the report
```

## Tech

- Vanilla HTML / CSS / JavaScript — no frameworks, no build step.
- Keyboard controls (`1` / `2` / `3`) and visible focus states for accessibility.
