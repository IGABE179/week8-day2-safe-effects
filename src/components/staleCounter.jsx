import { useEffect, useState } from "react"

// Snippet C, broken: the interval remembers count = 0 forever (stale closure)
function BrokenCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCount(count + 1), 1000)
    return () => clearInterval(id)
    // Deliberately broken for the lesson: count is missing from the array.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <p className="big">{count}</p>
}

// Snippet C, fixed: the updater function reads the latest value
function GoodCounter() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setCount((c) => c + 1), 1000)
    return () => clearInterval(id)
  }, [])

  return <p className="big">{count}</p>
}

export function StaleCounter() {
  return (
    <section className="widget">
      <h2>Round D. Stale closure: broken vs fixed</h2>
      <div className="grid2">
        <div className="card">
          <h3>Broken: setCount(count + 1)</h3>
          <BrokenCounter />
          <p className="muted">Stops at 1: the callback always calculates 0 + 1.</p>
        </div>
        <div className="card">
          <h3>Fixed: setCount(c =&gt; c + 1)</h3>
          <GoodCounter />
          <p className="muted">Keeps going past 5 with one interval.</p>
        </div>
      </div>
    </section>
  )
}