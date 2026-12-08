import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./app.jsx"
import "./index.css"

// Root StrictMode (development only): every Effect runs setup -> cleanup -> setup on mount.
// If the page behaves the same as with a single setup, the cleanup is correct.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
)