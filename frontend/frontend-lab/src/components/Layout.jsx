import { NavLink, Outlet } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

export default function Layout() {
  const { theme, toggle } = useTheme()
  const { user, logout } = useAuth()

  return (
    <div className="app-shell">
      <header className="topbar">
        <nav className="nav" aria-label="Primary navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/users">Users</NavLink>
          {user && <NavLink to="/profile">Profile</NavLink>}
          {user ? (
            <button className="nav-button" type="button" onClick={logout}>
              Logout ({user.name})
            </button>
          ) : (
            <NavLink to="/login">Login</NavLink>
          )}
          <button
            className="icon-button"
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}