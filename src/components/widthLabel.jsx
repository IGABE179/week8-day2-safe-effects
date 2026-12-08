import { useEffect, useState } from "react"

// Fix for snippet B: add and remove the SAME function
export function WidthLabel() {
  const [width, setWidth] = useState(() => window.innerWidth)

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth)
    }

    window.addEventListener("resize", handleResize)
    console.log("[WidthLabel] setup: resize listener added")

    return () => {
      window.removeEventListener("resize", handleResize)
      console.log("[WidthLabel] cleanup: resize listener removed")
    }
  }, [])

  return (
    <div className="card">
      <h3>Window width</h3>
      <p className="big">{width}px</p>
      <p className="muted">Resize the window. It only updates while visible.</p>
    </div>
  )
}