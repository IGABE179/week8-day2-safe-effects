import { useEffect, useEffectEvent, useState } from "react"

// useEffectEvent (React 19.2+): one interval, but it always reads the newest message
export function MessageReminder() {
  const [message, setMessage] = useState("Hello")
  const [lastReport, setLastReport] = useState("")

  const reportLatest = useEffectEvent(() => {
    console.log("[MessageReminder] latest message:", message)
    setLastReport(`${new Date().toLocaleTimeString()}: ${message}`)
  })

  useEffect(() => {
    const id = setInterval(() => reportLatest(), 3000)
    return () => clearInterval(id)
  }, []) // reportLatest is an Effect Event, so it is not a dependency

  return (
    <section className="widget">
      <h2>useEffectEvent: one timer, newest message</h2>
      <label className="field">
        Message
        <input value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <p className="muted">Every 3 seconds the timer reports the newest text, without restarting.</p>
      <p>Last report: {lastReport || "waiting..."}</p>
    </section>
  )
}