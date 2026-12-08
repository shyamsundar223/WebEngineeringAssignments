import { Link } from 'react-router-dom'

export default function UserCard({ user }) {
  return (
    <article className="user-card">
      <div>
        <h2>{user.name}</h2>
        <p>{user.role}</p>
      </div>
      <Link className="button" to={`/users/${user.id}`}>View profile</Link>
    </article>
  )
}