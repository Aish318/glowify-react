import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { CartIcon, HeartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/category/cleanser', label: 'Cleanser' },
  { to: '/category/serums', label: 'Serums' },
  { to: '/category/moisturizer', label: 'Moisturizer' },
]

export default function Header() {
  const { count } = useCart()
  const { user } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-top container">
        <button className="icon-btn menu-toggle" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <MenuIcon size={20} />
        </button>
        <Link to="/" className="logo">GlowiFy`</Link>

        <label className="search">
          <MenuIcon />
          <input type="search" placeholder="search what you want" />
          <SearchIcon />
        </label>

        <div className="header-icons">
          <Link to={user ? '/orders' : '/login'} className="icon-btn" aria-label={user ? `Account of ${user.name}` : 'Sign in'} title={user ? user.name : 'Sign in'}><UserIcon /></Link>
          <button className="icon-btn" aria-label="Wishlist"><HeartIcon /></button>
          <Link to="/cart" className="icon-btn cart-btn" aria-label={`Cart, ${count} items`}>
            <CartIcon size={24} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>
        </div>
      </div>

      <nav className={`nav ${open ? 'open' : ''}`}>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} onClick={() => setOpen(false)}>
            {l.label}
          </NavLink>
        ))}
        <a href="#about" onClick={() => setOpen(false)}>About Us</a>
      </nav>
    </header>
  )
}
