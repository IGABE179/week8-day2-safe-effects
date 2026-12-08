import { useState } from "react"
import { DelayedSearch } from "./components/delayedSearch"
import { MessageReminder } from "./components/messageReminder"
import { MessageViewer } from "./components/messageViewer"
import { ProductTitle } from "./components/productTitle"
import { Room } from "./components/room"
import { SafeTimer } from "./components/safeTimer"
import { SendMessage } from "./components/sendMessage"
import { StaleCounter } from "./components/staleCounter"
import { UserPanel } from "./components/userPanel"
import { WidthLabel } from "./components/widthLabel"

export default function App() {
  const [showWidgets, setShowWidgets] = useState(true)
  const [roomId, setRoomId] = useState(1)
  const [showViewer, setShowViewer] = useState(true)

  return (
    <main className="container">
      <h1>Safe Effects Dashboard</h1>
      <p className="muted">
        Every Effect has an honest dependency list and cleans up after itself. Open the Console
        (F12) to check that setup and cleanup messages are balanced.
      </p>

      <section className="widget">
        <h2>1 + 2. Timer and window width</h2>
        <button className="btn" onClick={() => setShowWidgets((v) => !v)}>
          {showWidgets ? "Hide timer and width" : "Show timer and width"}
        </button>
        {showWidgets ? (
          <div className="grid2">
            <SafeTimer />
            <WidthLabel />
          </div>
        ) : (
          <p className="muted">Both components unmounted: the interval and the resize listener were removed.</p>
        )}
      </section>

      <UserPanel />

      <section className="widget">
        <h2>Round A. Cleanup order when roomId changes</h2>
        <button className="btn" onClick={() => setRoomId((id) => id + 1)}>
          Next room
        </button>
        <Room roomId={roomId} />
        <p className="muted">Console: STOP room {roomId - 1 > 0 ? roomId - 1 : "…"} runs before START room {roomId}.</p>
      </section>

      <StaleCounter />
      <ProductTitle />
      <DelayedSearch />

      <section className="widget">
        <h2>Subscription: message bus</h2>
        <div className="row">
          <SendMessage />
          <button className="btn btn-outline" onClick={() => setShowViewer((v) => !v)}>
            {showViewer ? "Unmount viewer" : "Mount viewer"}
          </button>
        </div>
        {showViewer ? <MessageViewer /> : <p className="muted">Viewer unmounted: it no longer receives messages.</p>}
      </section>

      <MessageReminder />
    </main>
  )
}