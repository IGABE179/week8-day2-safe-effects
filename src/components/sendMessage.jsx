import { useRef } from "react"
import { messageBus } from "../utils/messageBus"

export function SendMessage() {
  const countRef = useRef(0)

  function send() {
    countRef.current += 1
    messageBus.dispatchEvent(
      new CustomEvent("message", { detail: `Hello from the event bus! (#${countRef.current})` }),
    )
  }

  return (
    <button className="btn" onClick={send}>
      Send message
    </button>
  )
}