import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import Cart from './Cart'

export default function Navbar() {
  const { totalItems } = useCart()
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/menu', label: 'Menu' },
    { to: '/orders', label: 'My Orders' },
  ]

  return (
    <>
      <nav style={styles.nav}>
        <div style={styles.inner}>
          <button style={styles.logo} onClick={() => navigate('/')}>
            <span style={styles.logoIcon}>☕</span>
            <span style={styles.logoText}>Illianos</span>
          </button>

          <div style={styles.links}>
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  ...styles.link,
                  ...(isActive ? styles.linkActive : {}),
                })}
              >
                {label}
              </NavLink>
            ))}
          </div>

          <div style={styles.right}>
            <button style={styles.cartBtn} onClick={() => setCartOpen(true)}>
              <span style={{ fontSize: '1.2rem' }}>🛒</span>
              {totalItems > 0 && (
                <span style={styles.badge}>{totalItems}</span>
              )}
            </button>
            <button style={styles.hamburger} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div style={styles.mobileMenu}>
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                style={({ isActive }) => ({
                  ...styles.mobileLink,
                  ...(isActive ? styles.mobileLinkActive : {}),
                })}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </NavLink>
            ))}
          </div>
        )}
      </nav>

      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(92,51,23,0.97)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 2px 20px rgba(0,0,0,0.2)',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    height: 68,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
  },
  logoIcon: { fontSize: '1.6rem' },
  logoText: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    fontWeight: 700,
    color: '#D4A96A',
    letterSpacing: '0.5px',
  },
  links: {
    display: 'flex',
    gap: 8,
  },
  link: {
    color: 'rgba(255,255,255,0.8)',
    padding: '6px 16px',
    borderRadius: 8,
    fontSize: '0.95rem',
    fontWeight: 500,
    transition: 'all 0.2s',
  },
  linkActive: {
    color: '#D4A96A',
    background: 'rgba(212,169,106,0.12)',
  },
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  cartBtn: {
    position: 'relative',
    background: 'rgba(212,169,106,0.15)',
    border: '1px solid rgba(212,169,106,0.3)',
    borderRadius: 10,
    padding: '8px 14px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: '#D4A96A',
    fontWeight: 600,
    fontSize: '0.9rem',
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    background: '#D4A96A',
    color: '#3B1F0A',
    borderRadius: '50%',
    width: 20,
    height: 20,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.7rem',
    fontWeight: 800,
  },
  hamburger: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: '#D4A96A',
    fontSize: '1.4rem',
    cursor: 'pointer',
    padding: '4px 8px',
    '@media (max-width: 640px)': { display: 'block' },
  },
  mobileMenu: {
    borderTop: '1px solid rgba(212,169,106,0.2)',
    padding: '12px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  },
  mobileLink: {
    color: 'rgba(255,255,255,0.8)',
    padding: '10px 12px',
    borderRadius: 8,
    fontSize: '1rem',
    fontWeight: 500,
  },
  mobileLinkActive: {
    color: '#D4A96A',
    background: 'rgba(212,169,106,0.12)',
  },
}
