import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const [email, setEmail] = useState('')
  const { user, login } = useAuth()
  const navigate = useNavigate()

  if (user) return <Navigate to="/profile" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!email.trim()) return
    await login(email.trim())
    navigate('/profile', { replace: true })
  }

  return (
    <section className="page narrow">
      <p className="eyebrow">Authentication stub</p>
      <h1>Login</h1>
      <form className="login-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email address</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
          required
        />
        <button className="button" type="submit">Sign in</button>
      </form>
    </section>
  )
}