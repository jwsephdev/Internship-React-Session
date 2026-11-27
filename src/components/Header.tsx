import { Link } from 'react-router-dom'
import './Header.css'

type HeaderProps = {
  query: string
  onQueryChange: (query: string) => void
  cartCount: number
}

function Header({ query, onQueryChange, cartCount }: HeaderProps) {
  return (
    <header className="header">
      <Link to="/" className="header__home">
        Home
      </Link>

      <Link to="/cart" className="header__cart">
        Cart{cartCount > 0 && <span className="header__cart-count"> ({cartCount})</span>}
      </Link>

      <div className="header__search" role="search">
        <input
          type="search"
          placeholder="Search plants"
          aria-label="Search plants"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <button type="button" className="header__search-button" aria-label="Search">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="16" y1="16" x2="21" y2="21" />
          </svg>
        </button>
      </div>
    </header>
  )
}

export default Header
