import { useEffect } from "react"

// Round A: cleanup for the old room runs before setup for the new room.
// Fix for snippet F: the options object is created INSIDE the Effect,
// so it is not a new dependency on every render.
export function Room({ roomId }) {
  useEffect(() => {
    const options = { roomId, server: "example" }
    console.log("START room", roomId, options)

    return () => console.log("STOP room", roomId)
  }, [roomId])

  return <p className="big">Current room: {roomId}</p>
}