# TypeMaster AI

> Practice Smarter. Type Faster. Master Every Keystroke.

An AI-powered typing practice platform, built phase by phase as a learning project on Linux.
This README describes the project **as it stands today (end of Phase 2)**.

## Status

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Project setup, design system, landing page | Done |
| 2 | Typing engine, test configuration, results | Done |
| 3 | Server-side result validation and calculations | Next |
| 4 | Authentication and PostgreSQL | Planned |
| 5 | Dashboard and typing history | Planned |
| 6 | Typing lessons | Planned |
| 7 | AI typing coach | Planned |
| 8 | Analytics and leaderboard | Planned |
| 9 | Docker and automated testing | Planned |
| 10 | AWS, Terraform, monitoring, security | Planned |

## What works today

- Responsive landing page with dark and light themes (theme is remembered in the browser).
- Interactive typing preview on the landing page.
- Full typing test at `/test`:
  - Durations: 15s, 30s, 1 min, 3 min, 5 min, 10 min, and a custom duration (5 to 3600 seconds).
  - Difficulty: beginner, intermediate, advanced, expert.
  - Categories: General English, Programming, Technology, Business, Science, Literature, News, Random words, Custom text.
  - Timer starts on the first keystroke and the test ends automatically at zero.
  - Correct, incorrect and cursor highlighting; backspace correction.
  - Live net WPM, accuracy and time left.
  - Results: net WPM, raw WPM, accuracy, uncorrected errors, corrected mistakes, time typed and most missed keys.
  - Paste and drop are blocked in the typing area.
- Backend skeleton: FastAPI with a `/health` endpoint.

## What does NOT exist yet

Be clear about this when demonstrating the project:

- No login, accounts or database. Results are not saved anywhere.
- No lessons, AI coach, analytics or leaderboard.
- The backend does nothing except report health.
- Phone soft keyboards are not supported yet (the typing area listens for physical key events).
- Pricing and testimonial content is placeholder text.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, React Router 6, plain CSS with design tokens |
| Tests | Vitest |
| Backend | Python 3, FastAPI, Uvicorn |
| Planned | PostgreSQL, SQLAlchemy, Docker, GitHub Actions, Terraform, AWS |

## Project structure

```
typemaster-ai/
  README.md
  .gitignore
  docs/
    CODE_EXPLAINED.md        file-by-file explanation of the code
  frontend/
    index.html
    package.json
    vite.config.js
    src/
      main.jsx               app entry, mounts React and the router
      App.jsx                navbar, theme toggle, routes, landing page
      engine/
        typing.js            pure maths: WPM, accuracy
        typing.test.js
        session.js           pure state machine for one test run
        session.test.js
      hooks/
        useTypingTest.js     connects the engine to React (timer, key handling)
      data/
        passages.js          categories, difficulties, passage generator
      components/
        TypingPreview.jsx    small demo on the landing page
        TestConfig.jsx       settings screen
        TestRun.jsx          the live test screen
        Results.jsx          results screen
        Sections.jsx         landing page sections
      pages/
        TypingTest.jsx       owns the config -> run -> results flow
      styles/
        tokens.css           colours, radius, fonts (dark and light)
        global.css           layout and component styles
  backend/
    requirements.txt
    app/main.py              FastAPI app with /health
  infra/                     empty until Phase 10
```

## Setup on Linux (Debian/Ubuntu)

```bash
sudo apt update && sudo apt install -y git curl python3 python3-venv
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt install -y nodejs
```

### Run the frontend
```bash
cd frontend
npm install
npm test          # unit tests for the typing engine
npm run dev       # http://localhost:5173  (typing test at /test)
npm run build     # production build into frontend/dist
```

### Run the backend
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload     # http://localhost:8000/docs
```
Check it: `curl http://localhost:8000/health` returns `{"status":"ok"}`.

## How the typing numbers are calculated

The standard convention is **1 word = 5 characters**.

| Metric | Formula | Meaning |
|--------|---------|---------|
| Net WPM | correct characters / 5 / minutes | Speed counting only correct characters on screen |
| Raw WPM | all keystrokes / 5 / minutes | Speed counting every key pressed, mistakes included |
| Accuracy | (keystrokes - wrong keystrokes) / keystrokes x 100 | Share of key presses that were right |
| Uncorrected errors | typed length - correct characters | Wrong characters still on screen at the end |
| Corrected mistakes | backspaces over a wrong character | Mistakes you fixed |

Important details:

- **Corrected mistakes still lower accuracy.** Accuracy is based on every key press, so a typo that you fix still counts as one wrong keystroke. This is the same idea used by most typing sites.
- **Elapsed time is floored at 1 second** for WPM, so the first few keystrokes do not show absurd speeds like 500 WPM.
- **Elapsed time is capped at the test duration**, so a late timer tick cannot inflate or deflate the result.
- The timer starts on the **first keystroke**, not when the test screen opens.

## Design notes and decisions

1. **Engine is separate from React.** `typing.js` and `session.js` contain no React or browser code, so they are easy to unit test and can later be reused on the server for validation.
2. **State machine for a test run.** `session.js` is a reducer: the state only changes through three actions (`char`, `back`, `end`). This keeps behaviour predictable.
3. **Key events instead of an input box.** The test listens to `keydown` on a focusable div. That gives full control over what counts as a keystroke and makes blocking paste simple.
4. **Difficulty is a text transform for now.** Beginner strips capitals and punctuation, advanced adds numbers, expert adds symbols and brackets. Properly graded content can replace this later.
5. **Design tokens.** All colours live in `tokens.css` as CSS variables, so dark and light themes are a few lines each.

## Known limitations

- Anti-cheat is client-side only. A determined user can fake results because nothing is validated on a server yet. Phase 3 and 4 add server-side checks before anything reaches a leaderboard.
- Blocking paste does not stop scripted key events. Server-side checks (plausible WPM, keystroke timing) are the real defence.
- Passages are a small built-in set, so repeats are likely.
- On the 10-minute test the generated passage may be shorter than a fast typist needs; the test ends early if the passage is completed.

## Security notes

- Secrets must never be committed. `.gitignore` excludes `.env` files, `node_modules`, `.venv`, and build output.
- When the AI coach is added, API keys live only in the backend environment, never in frontend code.
- Before every commit run `git status` and look at what you are adding.

## Git workflow

```bash
git add .
git commit -m "Short, specific message"
git push
```
One commit per meaningful change (for example "Phase 3: result validation endpoint").

## Roadmap

See the status table above. Next: Phase 3 adds a `POST /results` endpoint that recomputes the metrics on the server and rejects implausible submissions.
