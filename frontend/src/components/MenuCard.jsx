import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function MenuCard({ item }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)

  const inCart = items.find(i => i.id === item.id)

  function handleAdd() {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <div style={styles.card}>
      <div style={styles.emojiWrap}>
        <span style={styles.emoji}>{item.emoji}</span>
      </div>
      <div style={styles.body}>
        <div style={styles.topRow}>
          <h3 style={styles.name}>{item.name}</h3>
          <span
            className={`badge ${item.is_hot ? 'badge-hot' : 'badge-cold'}`}
            style={{ fontSize: '0.68rem' }}
          >
            {item.is_hot ? '🔥 Hot' : '❄️ Cold'}
          </span>
        </div>
        <p style={styles.desc}>{item.description}</p>
        <div style={styles.footer}>
          <span style={styles.price}>${item.price.toFixed(2)}</span>
          <button
            style={{
              ...styles.btn,
              ...(added ? styles.btnAdded : {}),
            }}
            onClick={handleAdd}
          >
            {added ? '✓ Added!' : inCart ? `+ Add Again` : '+ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: '0 2px 12px rgba(92,51,23,0.08)',
    border: '1px solid #F0E0CC',
    display: 'flex',
    flexDirection: 'column',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'default',
  },
  emojiWrap: {
    background: 'linear-gradient(135deg, #FDF0DC, #FAE5BF)',
    padding: '28px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: '3.2rem',
    lineHeight: 1,
  },
  body: {
    padding: '16px 18px 18px',
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
    flex: 1,
  },
  topRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  name: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.05rem',
    fontWeight: 600,
    color: '#2C1A0E',
    flex: 1,
  },
  desc: {
    fontSize: '0.82rem',
    color: '#7A5C44',
    lineHeight: 1.5,
    flex: 1,
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  price: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.15rem',
    fontWeight: 700,
    color: '#5C3317',
  },
  btn: {
    background: '#5C3317',
    color: '#fff',
    border: 'none',
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: '0.78rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  },
  btnAdded: {
    background: '#4A8C5C',
  },
}
