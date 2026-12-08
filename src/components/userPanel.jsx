import { useState } from "react"
import { UserDetails } from "./userDetails"

const USER_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

export function UserPanel() {
  const [userId, setUserId] = useState(1)

  return (
    <section className="widget">
      <h2>3. User selector with an abortable request</h2>
      <p className="muted">
        Click several users quickly, then check the Network tab: old requests show as cancelled.
        User 11 does not exist, so it shows the Error state.
      </p>
      <div className="choices">
        {[...USER_IDS, 11].map((id) => (
          <button
            key={id}
            className={id === userId ? "chip selected" : "chip"}
            onClick={() => setUserId(id)}
            aria-pressed={id === userId}
          >
            User {id}
          </button>
        ))}
      </div>
      <UserDetails userId={userId} />
    </section>
  )
}