import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'

export default function Home() {
  const { theme } = useTheme()

  return (
    <section className="page">
      <p className="eyebrow">ITEX 320 · React Lab</p>
      <h1>Frontend Engineering Lab</h1>
      <p className="lede">
        Explore component architecture, routing, Context, hooks, and protected pages
        in a Vite + React 19 single-page application.
      </p>
      <div className="actions">
        <Link className="button" to="/users">Browse users</Link>
        <Link className="button secondary" to="/login">Open login</Link>
      </div>
      <p className="status">Current theme: <strong>{theme}</strong></p>
    </section>
  )
}