import { useState } from 'react'
import { Link, Outlet } from 'react-router-dom'

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <>
      <header className={'site-header' + (menuOpen ? ' is-menu-open' : '')}>
        <div className="container">
          <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
            Paw &amp; Play
          </Link>
          <button
            type="button"
            className="nav-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
            <span className="nav-toggle-bar" />
          </button>
          <nav className="nav" aria-label="Main navigation">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/blog" className="nav-link-blog" onClick={() => setMenuOpen(false)}>Blog</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Paw &amp; Play. Pet toys and dog breed guides.</p>
        </div>
      </footer>
    </>
  )
}
