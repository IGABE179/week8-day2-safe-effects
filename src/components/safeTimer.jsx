import { useEffect, useState } from "react"

// Fix for snippet A (timer keeps running) and C (counter stuck at 1)
export function SafeTimer() {
  const [seconds, setSeconds] = useState(0)
  const [running, setRunning] = useState(true)

  useEffect(() => {
    if (!running) return // nothing to start, so nothing to clean up

    const id = setInterval(() => {
      setSeconds((s) => s + 1) // updater: always uses the latest value
    }, 1000)
    console.log("[SafeTimer] setup: interval", id)

    return () => {
      clearInterval(id)
      console.log("[SafeTimer] cleanup: interval", id)
    }
  }, [running])

  return (
    <div className="card">
      <h3>On/off timer</h3>
      <p className="big">{seconds}s</p>
      <div className="row">
        <button className="btn" onClick={() => setRunning((r) => !r)}>
          {running ? "Pause" : "Start"}
        </button>
        <button className="btn btn-outline" onClick={() => setSeconds(0)}>
          Reset
        </button>
      </div>
    </div>
  )
}