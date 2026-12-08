import { useAuth } from '../context/AuthContext.jsx'

export default function Profile() {
  const { user } = useAuth()

  return (
    <section className="page">
      <p className="eyebrow">Protected page</p>
      <h1>Profile</h1>
      <p>Welcome, <strong>{user.name}</strong>.</p>
      <dl className="details">
        <div><dt>User ID</dt><dd>{user.id}</dd></div>
        <div><dt>Email</dt><dd>{user.email}</dd></div>
      </dl>
    </section>
  )
}
