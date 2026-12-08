import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="page not-found">
      <p className="eyebrow">404 error</p>
      <h1>Page not found</h1>
      <p>The route you requested does not exist.</p>
      <Link className="button" to="/">Go home</Link>
    </section>
  )
}