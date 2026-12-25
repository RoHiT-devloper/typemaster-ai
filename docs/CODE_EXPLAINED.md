# Code explained (through Phase 2)

Read in this order: engine, hook, data, components, page, app, styles, backend.

---

## 1. `frontend/src/engine/typing.js`
Four tiny pure functions. "Pure" means the same input always gives the same output and nothing outside is touched.

```js
export const rawWpm = (totalTyped, ms) => (ms > 0 ? totalTyped / 5 / (ms / 60000) : 0)
```
- `totalTyped / 5` converts characters to "words".
- `ms / 60000` converts milliseconds to minutes.
- `ms > 0 ? ... : 0` avoids dividing by zero before the test starts.

`netWpm` is the same but you pass only the **correct** characters.

`accuracy(correct, totalTyped)` returns a percentage and returns 100 when nothing has been typed.

`countCorrect(passage, typed)` walks through what the user typed and counts positions where the character matches the passage at the same index.

**Why a separate file:** easy to test and reuse on the backend logic later.

## 2. `frontend/src/engine/typing.test.js`
Vitest tests that lock in the formulas. Example: 300 correct characters in 60,000 ms must equal 60 WPM (300 / 5 = 60 words in 1 minute). If you change a formula by mistake, a test fails.

## 3. `frontend/src/engine/session.js`
The heart of the test. It models **one run** of a test.

### `initSession(passage, durationMs)`
Returns the starting state:
- `typed`: what the user has typed so far
- `keystrokes`: every key press
- `wrongKeystrokes`: key presses that did not match the expected letter
- `corrected`: wrong characters later removed by backspace
- `missed`: map like `{ e: 3 }`, counting which expected keys were mistyped
- `startedAt` / `endedAt`: timestamps (null until they happen)

### `reduce(state, action)`
A reducer: takes the old state and an action, returns a **new** state (never edits the old one).

- `char`: ignored if the test ended or the passage is complete. Otherwise it compares the pressed key to `passage[typed.length]`. It appends the key, sets `startedAt` on the first key, increments `keystrokes`, and if wrong increments `wrongKeystrokes` and records the expected key in `missed`.
- `back`: removes the last character. If the removed character was wrong, `corrected` goes up. Backspace does **not** reduce `keystrokes` or `wrongKeystrokes`, which is why a corrected typo still affects accuracy.
- `end`: stores `endedAt` once; later `end` actions are ignored.

### `summarize(state, now)`
Turns state into the numbers shown on screen.
- `elapsed` = time since the first key, capped at the test duration.
- `ms` = elapsed floored at 1000 so early WPM is not silly.
- Returns net WPM, raw WPM, accuracy, errors (`typed.length - correct`), corrected, and the missed-keys map.

## 4. `frontend/src/engine/session.test.js`
Tests the reducer: the clock starts on the first key, wrong keys are tracked, backspaced mistakes count as corrected and not as errors, and input after the end is ignored.

## 5. `frontend/src/hooks/useTypingTest.js`
A React hook that connects the pure engine to the browser.

- `useReducer(reduce, ...)` holds the session state.
- A `now` state is updated every 100 ms by `setInterval`, but **only while a test is running**. The effect re-runs when `startedAt` or `endedAt` changes and clears the interval on cleanup.
- Inside the interval, if the elapsed time reached the duration, it dispatches `end` with a timestamp of exactly `startedAt + duration`, so the result is not affected by timer jitter.
- A second effect ends the test when the user finishes the whole passage early.
- `onKey` handles `keydown`: ignores shortcuts (Ctrl/Meta/Alt), maps Backspace to `back`, ignores non-character keys (Shift, arrows), and dispatches `char` for printable keys. `preventDefault` stops the browser from scrolling on Space and similar.
- `remainingMs` is computed from `now`; before the first key it equals the full duration.
- Returns `state`, live numbers from `summarize`, `remainingMs`, and `onKey`.

## 6. `frontend/src/data/passages.js`
- `CATEGORIES`, `DIFFICULTIES`, `DURATIONS` are the options shown in the UI.
- `S` holds sentences per category; `WORDS` is a word pool for "Random words".
- `shuffle` is a Fisher-Yates shuffle that returns a new array.
- `applyDifficulty(text, level)`:
  - beginner: lowercase, only letters and spaces
  - intermediate: unchanged
  - advanced: every 7th word gets a number appended
  - expert: every 5th word gets brackets or a symbol, every 7th gets a 3-digit number
- `buildPassage({ category, difficulty, seconds, custom })`:
  - custom text is returned as typed (trimmed)
  - otherwise it targets `max(200, seconds * 8)` characters (roughly a 96 WPM pace), keeps appending shuffled sentences or words until long enough, then applies difficulty.

## 7. Components

### `TestConfig.jsx`
The settings screen. It receives `cfg` and `setCfg` from the page and uses a `set(key, value)` helper that copies the config and changes one field. `Chip` is a small toggle button with `aria-pressed` for accessibility. The custom duration input is clamped to 5 to 3600 seconds. Custom text needs at least 20 characters, otherwise the Start button is disabled.

### `TestRun.jsx`
The live screen. Calls `useTypingTest`, focuses the typing area on mount, and calls `onFinish(live)` once `endedAt` is set. Esc restarts. The passage is rendered one `<span>` per character with a class: `c-ok`, `c-bad`, `c-todo`, and the current position also gets `c-cur` (the blinking cursor). `onPaste` and `onDrop` are cancelled.

### `Results.jsx`
Shows six stat cards and the top five missed keys sorted by count. Each card has a `title` tooltip explaining the formula. Two buttons: try again (same settings, new passage) or change settings.

### `TypingPreview.jsx`
A simplified version of the test for the landing page. One fixed sentence, no countdown, uses `typing.js` directly. Note it computes accuracy from the characters currently correct, so it can differ slightly from the full test, which uses total wrong keystrokes.

### `Sections.jsx`
Data arrays (`FEATURES`, `STEPS`, `PLANS`, `FAQ`) are mapped into cards. To change landing page content you edit the arrays, not the layout.

## 8. `frontend/src/pages/TypingTest.jsx`
Owns the flow with three pieces of state:
- `cfg`: the chosen settings
- `run`: `null` or `{ id, passage }`
- `result`: `null` or the final numbers

It shows Results if `result` exists, else TestRun if `run` exists, else TestConfig. `key={run.id}` forces React to create a fresh TestRun (resetting all hook state) whenever the id changes, which is how Restart works.

## 9. `frontend/src/App.jsx` and `main.jsx`
- `main.jsx` mounts React and wraps the app in `BrowserRouter`.
- `App.jsx` holds the theme in state, saves it to `localStorage`, and writes it to `document.documentElement.dataset.theme`, which switches the CSS variables.
- Routes: `/` shows the landing page, `/test` shows the typing test.
- Nav links for Lessons, AI Coach and Leaderboard currently jump to the features section because those pages do not exist yet.

## 10. Styles
- `tokens.css`: colour variables for `[data-theme='dark']` and `[data-theme='light']`, plus radius and fonts.
- `global.css`: uses only those variables. Notable parts: `.typebox` (monospace passage area), `.c-ok/.c-bad/.c-cur` (typing feedback), `.chip` (option buttons), `prefers-reduced-motion` turns off the blinking cursor for people who need that.

## 11. Backend `backend/app/main.py`
```python
app = FastAPI(title="TypeMaster AI API", version="0.1.0")

@app.get("/health")
def health() -> dict:
    return {"status": "ok"}
```
Creates the app and one route. `/docs` is generated automatically from the code. Health endpoints are used later by Docker, load balancers and monitoring to check the service is alive.

## 12. How one test flows end to end
1. User picks settings in `TestConfig` and clicks Start.
2. `TypingTest` calls `buildPassage` and stores `{ id, passage }`.
3. `TestRun` mounts, `useTypingTest` creates a session, and the typing area gets focus.
4. Each key press goes `onKeyDown` -> `onKey` -> `dispatch` -> `reduce` -> new state -> re-render.
5. The first key sets `startedAt`; the interval then updates `now` every 100 ms.
6. At time zero (or end of passage) an `end` action sets `endedAt`.
7. `TestRun` passes `summarize(...)` to `onFinish`; `TypingTest` stores it and shows `Results`.
