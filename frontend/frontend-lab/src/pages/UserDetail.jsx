import { Link, useParams } from 'react-router-dom'
import { users } from './Users.jsx'

export default function UserDetail() {
  const { id } = useParams()
  const user = users.find((item) => item.id === Number(id))

  if (!user) {
    return (
      <section className="page">
        <h1>User not found</h1>
        <Link className="button" to="/users">Back to users</Link>
      </section>
    )
  }

  return (
    <section className="page">
      <p className="eyebrow">User #{user.id}</p>
      <h1>{user.name}</h1>
      <dl className="details">
        <div><dt>Role</dt><dd>{user.role}</dd></div>
        <div><dt>Email</dt><dd>{user.email}</dd></div>
        <div><dt>Location</dt><dd>{user.location}</dd></div>
      </dl>
      <Link className="button" to="/users">Back to users</Link>
    </section>
  )
}