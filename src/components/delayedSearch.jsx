import { useEffect, useState } from "react"

// Timeout cleanup: only the last word is "searched" after 500 ms
export function DelayedSearch() {
  const [query, setQuery] = useState("")
  const [searched, setSearched] = useState("")

  useEffect(() => {
    const id = setTimeout(() => {
      setSearched(query)
      console.log("[DelayedSearch] search for:", query)
    }, 500)

    return () => clearTimeout(id) // cancel the previous timeout before the next one
  }, [query])

  return (
    <section className="widget">
      <h2>Timeout: delayed search</h2>
      <label className="field">
        Type quickly
        <input value={query} onChange={(e) => setQuery(e.target.value)} />
      </label>
      <p>Typing now: {query}</p>
      <p>Searched after 500 ms pause: {searched}</p>
    </section>
  )
}