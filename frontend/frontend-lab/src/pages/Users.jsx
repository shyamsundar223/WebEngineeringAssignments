import { useEffect, useState } from 'react'
import UserCard from '../components/UserCard.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export const users = [
  { id: 1, name: 'Aarav Sharma', role: 'Frontend Developer', email: 'aarav@example.com', location: 'Kathmandu' },
  { id: 2, name: 'Maya Gurung', role: 'UI Designer', email: 'maya@example.com', location: 'Pokhara' },
  { id: 3, name: 'Suman Rai', role: 'Backend Developer', email: 'suman@example.com', location: 'Itahari' },
  { id: 4, name: 'Priya Karki', role: 'Product Engineer', email: 'priya@example.com', location: 'Lalitpur' },
]

export default function Users() {
  const [search, setSearch] = useLocalStorage('users-search', '')
  const [viewportWidth, setViewportWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const filteredUsers = users.filter((user) =>
    `${user.name} ${user.role}`.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Directory</p>
          <h1>Users</h1>
        </div>
        <p className="viewport-status">Viewport: {viewportWidth}px</p>
      </div>
      <label className="search-label">
        Search users
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Name or role"
        />
      </label>
      <div className="user-grid">
        {filteredUsers.map((user) => <UserCard key={user.id} user={user} />)}
      </div>
      {filteredUsers.length === 0 && <p className="empty">No users match your search.</p>}
    </section>
  )
}