import { useEffect, useState } from "react"

// Fix for snippet E: AbortController cancels the old request,
// and the aborted checks stop an old response from updating the new view
export function UserDetails({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    async function loadUser() {
      setLoading(true)
      setError("")
      setUser(null)
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error(`Could not load user ${userId} (status ${response.status})`)
        const data = await response.json()
        if (!controller.signal.aborted) setUser(data)
      } catch (err) {
        if (!controller.signal.aborted) setError(err.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    console.log("[UserDetails] setup: request user", userId)
    loadUser() // the Effect itself is NOT async; it calls an async function

    return () => {
      controller.abort()
      console.log("[UserDetails] cleanup: aborted request for user", userId)
    }
  }, [userId])

  if (loading) return <p className="status">Loading user {userId}...</p>
  if (error) return <p role="alert" className="error-text">Error: {error}</p>
  if (!user) return <p className="muted">No user found.</p>

  return (
    <div className="user">
      <h3>{user.name}</h3>
      <p>
        {user.email} · {user.address.city}
      </p>
      <p className="muted">Company: {user.company.name}</p>
    </div>
  )
}