# NOTES: Fix the leaky effects

Week 8 · Day 2 classwork: cleanup, race conditions, stale closures and honest dependencies.

## Round A. Predict the cleanup order when roomId changes

| Moment | Console (production) |
| --- | --- |
| First mount | `START room 1` |
| Click "Next room" | `STOP room 1` → `START room 2` |
| Unmount | `STOP room 2` |

In development with root StrictMode, an extra `STOP room 1` → `START room 1` appears on the first mount. The page looks the same as with one setup, which proves the cleanup is correct.

## The six broken snippets

### A. Timer keeps logging after unmount
**Bug:** the interval ID is never saved, so nothing stops it. It keeps running after the component is gone, and StrictMode creates a second one.
```jsx
useEffect(() => {
  const id = setInterval(() => console.log("tick"), 1000)
  return () => clearInterval(id)
}, [])
```
In the app: `src/components/safeTimer.jsx`

### B. Cleanup does not remove the listener
**Bug:** the two arrow functions look the same but are two different functions. `removeEventListener` must get the same function reference.
```jsx
useEffect(() => {
  function handleResize() {
    console.log("width", window.innerWidth)
  }
  window.addEventListener("resize", handleResize)
  return () => window.removeEventListener("resize", handleResize)
}, [])
```
In the app: `src/components/widthLabel.jsx`

### C. Counter stops increasing
**Bug:** stale closure. The interval was created when `count` was 0, so it always calculates `0 + 1` and stays at 1.
```jsx
useEffect(() => {
  const id = setInterval(() => setCount((c) => c + 1), 1000)
  return () => clearInterval(id)
}, [])
```
In the app: `src/components/staleCounter.jsx` shows the broken and fixed versions side by side.

### D. Tab title never follows a changed product name
**Bug:** the Effect reads `productName` but the array is `[]`, so it only runs on mount.
```jsx
useEffect(() => {
  document.title = productName
}, [productName])
```
In the app: `src/components/productTitle.jsx`

### E. Old request can update a new user view
**Bug:** race condition. If user 1 is slow and user 2 is fast, user 1's response can arrive last and replace user 2. There is also no error handling.
```jsx
useEffect(() => {
  const controller = new AbortController()
  fetch(`/api/users/${userId}`, { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error("Request failed")
      return response.json()
    })
    .then((data) => setUser(data))
    .catch((error) => {
      if (!controller.signal.aborted) setError(error.message)
    })
  return () => controller.abort()
}, [userId])
```
In the app: `src/components/userDetails.jsx` (with Loading, Error and Success states)

### F. A new options object causes needless restarts
**Bug:** `const options = { roomId }` creates a new object on every render, so React sees a changed dependency and restarts the Effect even when `roomId` is the same.
```jsx
useEffect(() => {
  const options = { roomId }
  console.log("Connect with", options)
}, [roomId])
```
In the app: `src/components/room.jsx`

## Safe Effects Dashboard: tests

1. **Show/Hide toggle:** hiding the timer and width components logs `[SafeTimer] cleanup` and `[WidthLabel] cleanup`. Setup and cleanup messages are balanced.
2. **Counter:** goes past 5 and stops when hidden or paused. Only one interval is active, because each cleanup clears the previous one.
3. **Resize listener:** the width only updates while the component is visible. After hiding it, resizing logs nothing.
4. **User selector:** clicking users 1 → 2 → 3 quickly shows `[UserDetails] cleanup: aborted request` for the old users. In the Network tab, the old requests show as "(canceled)", and only the last user appears. User 11 shows the Error state.
5. **StrictMode:** on mount, the Console shows setup → cleanup → setup for every Effect. Because the page still behaves the same (one timer, one listener, one active request), the cleanup is correct. If a cleanup were missing, I would see a timer ticking twice as fast or duplicate logs.

## Every dependency explained

| Component | Dependencies | Why |
| --- | --- | --- |
| SafeTimer | `[running]` | Pausing must stop the interval and starting must create a new one |
| WidthLabel | `[]` | The listener does not read any props or state; `setWidth` is stable |
| UserDetails | `[userId]` | A new user must cancel the old request and start a new one |
| Room | `[roomId]` | The options object is created inside the Effect, so only `roomId` is needed |
| ProductPage | `[productName]` | The title must follow the product name |
| DelayedSearch | `[query]` | Every new query cancels the previous timeout |
| MessageViewer | `[]` | Subscribes once; `setMessage` is stable |
| MessageReminder | `[]` | `reportLatest` is an Effect Event, so it reads the newest message without being a dependency |

## Self-check answers

1. **Cleanup with `[roomId]`:** before setup runs again for a new `roomId`, when the component unmounts, and in the development StrictMode test.
2. **"Only on unmount" is wrong:** a dependency change also ends the previous Effect, so cleanup runs before the next setup.
3. **clearTimeout vs clearInterval:** `clearTimeout` cancels a one-time timeout; `clearInterval` cancels a repeating interval.
4. **Same function reference:** removal must identify the original listener; a new arrow function is a different function.
5. **Subscribing:** registering a callback so an outside source can push new information to it; cleanup unsubscribes.
6. **The race condition:** user 1's slow response arrives after user 2's and wrongly replaces it.
7. **Ignore flag:** stops the old Effect from setting state, but does not cancel the network request.
8. **AbortController + fetch:** pass `controller.signal` to `fetch` and call `controller.abort()` in cleanup.
9. **`useEffect(async () => …)`:** an async function returns a Promise, but setup must return nothing or a cleanup function.
10. **Stuck at 1:** the closure keeps `count = 0` from the first render and always sets 1.
11. **`setCount(c => c + 1)`:** when the new value depends on the current value and an old closure could be stale.
12. **Reactive dependency:** a prop, state or value declared in the component that the Effect reads, for example `roomId` and `query`.
13. **New object in the array:** it has a new reference every render, so React thinks it changed.
14. **useEffectEvent:** when an Effect callback needs the latest values without resubscribing; React 19.2 or newer.
15. **StrictMode's extra cycle:** it exposes missing cleanup before the app reaches production.