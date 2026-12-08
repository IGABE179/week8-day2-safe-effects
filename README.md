# Safe Effects Dashboard

Week 8 · Day 2 classwork (SheCanCode): `useEffect` cleanup, race conditions, stale closures and honest dependency arrays.

## What's inside

- On/off timer and live window width, mounted and unmounted by a Show/Hide toggle
- User selector with an abortable request (Loading, Error and Success states)
- Room demo showing the cleanup order when a prop changes
- Stale-closure counter: broken and fixed side by side
- Tab title that follows a product name, a delayed search with timeout cleanup
- A message-bus subscription and a `useEffectEvent` example

## Run it

```bash
npm install
npm run dev
```

Open the Console (F12) to see setup and cleanup messages, and the Network tab to see cancelled requests. See `NOTES.md` for the six fixed snippets and self-check answers.