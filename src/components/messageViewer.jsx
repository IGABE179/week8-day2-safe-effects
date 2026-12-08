import { useEffect, useState } from "react"
import { messageBus } from "../utils/messageBus"

// Subscribe on setup, unsubscribe in cleanup
export function MessageViewer() {
  const [message, setMessage] = useState("Nothing yet")

  useEffect(() => {
    function receive(event) {
      setMessage(event.detail)
    }

    messageBus.addEventListener("message", receive)
    console.log("[MessageViewer] subscribed")

    return () => {
      messageBus.removeEventListener("message", receive)
      console.log("[MessageViewer] unsubscribed")
    }
  }, [])

  return <p className="big">Latest message: {message}</p>
}