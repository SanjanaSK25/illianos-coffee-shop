import { useState, useEffect } from 'react'
import MenuCard from '../components/MenuCard'

const API = 'http://localhost:8000'

const CATEGORY_INFO = {
  All:      { emoji: '🍽', color: '#5C3317' },
  Coffee:   { emoji: '☕', color: '#4A2E1A' },
  Chai:     { emoji: '🫖', color: '#7A3B1E' },
  Matcha:   { emoji: '🍵', color: '#3A6B3A' },
  Specials: { emoji: '✨', color: '#8B4B00' },
  Pastries: { emoji: '🥐', color: '#6B3A20' },
}

export default function Menu() {
  const [items, setItems] = useState([])
  const [categories, setCategories] = useState(['All'])
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([
      fetch(`${API}/menu`).then(r => r.json()),
      fetch(`${API}/categories`).then(r => r.json()),
    ])
      .then(([menu, cats]) => {
        setItems(menu)
        setCategories(['All', ...cats])
      })
      .catch(() => setError('Could not load menu. Make sure the backend is running on port 8000.'))
      .finally(() => setLoading(false))
  }, [])

  const filtered = items.filter(item => {
    const matchCat = activeCategory === 'All' || item.category === activeCategory
    const matchSearch = !search || item.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div style={styles.page}>
      {/* Header */}
      <div style={styles.header}>
        <div className="container">
          <h1 style={styles.title}>Our Menu</h1>
          <p style={styles.subtitle}>Fresh, crafted, and made with love — every single day</p>
        </div>
      </div>

      <div className="container">
        {/* Search */}
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            style={styles.search}
            placeholder="Search drinks or pastries..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button style={styles.clearSearch} onClick={() => setSearch('')}>✕</button>
          )}
        </div>

        {/* Category Tabs */}
        <div style={styles.tabs}>
          {categories.map(cat => {
            const info = CATEGORY_INFO[cat] || { emoji: '•', color: '#5C3317' }
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                style={{
                  ...styles.tab,
                  ...(active ? { ...styles.tabActive, background: info.color } : {}),
                }}
                onClick={() => setActiveCategory(cat)}
              >
                {info.emoji} {cat}
              </button>
            )
          })}
        </div>

        {/* Results count */}
        {!loading && !error && (
          <p style={styles.count}>
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            {search ? ` matching "${search}"` : ''}
          </p>
        )}

        {/* Grid */}
        {loading && <div className="spinner" />}

        {error && (
          <div style={styles.errorBox}>
            <span style={{ fontSize: '2rem' }}>⚠️</span>
            <p style={{ fontWeight: 600, color: '#B54343' }}>{error}</p>
            <p style={{ fontSize: '0.85rem', color: '#7A5C44', marginTop: 4 }}>
              Run: <code style={styles.code}>cd backend && uvicorn main:app --reload</code>
            </p>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div style={styles.empty}>
            <span style={{ fontSize: '3rem' }}>🔍</span>
            <p>No items found. Try a different search or category.</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div style={styles.grid}>
            {filtered.map(item => (
              <div key={item.id} className="fade-in">
                <MenuCard item={item} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh', paddingBottom: 60 },
  header: {
    background: 'linear-gradient(135deg, #3B1F0A, #5C3317)',
    padding: '52px 0',
    marginBottom: 40,
    textAlign: 'center',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '3rem',
    fontWeight: 700,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  subtitle: {
    color: 'rgba(212,169,106,0.85)',
    fontSize: '1.05rem',
  },
  searchWrap: {
    position: 'relative',
    marginBottom: 28,
  },
  searchIcon: {
    position: 'absolute',
    left: 16,
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '1rem',
  },
  search: {
    width: '100%',
    padding: '13px 48px 13px 44px',
    borderRadius: 12,
    border: '1.5px solid #E8D5BC',
    background: '#fff',
    fontSize: '0.95rem',
    color: '#2C1A0E',
    outline: 'none',
    boxShadow: '0 2px 8px rgba(92,51,23,0.06)',
    transition: 'border 0.2s',
  },
  clearSearch: {
    position: 'absolute',
    right: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: '#9E8070',
    fontSize: '0.9rem',
    padding: '4px 6px',
  },
  tabs: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  tab: {
    background: '#fff',
    border: '1.5px solid #E8D5BC',
    color: '#5C4033',
    padding: '8px 18px',
    borderRadius: 999,
    fontSize: '0.88rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  tabActive: {
    color: '#fff',
    border: '1.5px solid transparent',
  },
  count: {
    fontSize: '0.85rem',
    color: '#9E8070',
    marginBottom: 24,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: 24,
  },
  errorBox: {
    background: '#FFF5F5',
    border: '1px solid #FFD5D5',
    borderRadius: 12,
    padding: 32,
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },
  code: {
    background: '#F5E8D8',
    padding: '3px 8px',
    borderRadius: 6,
    fontFamily: 'monospace',
    fontSize: '0.85rem',
  },
  empty: {
    textAlign: 'center',
    padding: 60,
    color: '#7A5C44',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 12,
  },
}
