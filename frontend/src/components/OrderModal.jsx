import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useNavigate } from 'react-router-dom'

const API = 'http://localhost:8000'

export default function OrderModal({ onClose, onSuccess }) {
  const { items, totalPrice, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', notes: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) { setError('Please enter your name.'); return }
    setLoading(true); setError('')
    try {
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer_name: form.name,
          customer_email: form.email || null,
          customer_phone: form.phone || null,
          notes: form.notes || null,
          items: items.map(i => ({ menu_item_id: i.id, quantity: i.quantity })),
        }),
      })
      if (!res.ok) throw new Error('Failed to place order')
      const order = await res.json()
      clearCart()
      onSuccess()
      navigate(`/orders?highlight=${order.id}`)
    } catch (err) {
      setError('Could not place order. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <div style={styles.overlay} onClick={onClose} />
      <div style={styles.modal}>
        <div style={styles.header}>
          <h2 style={styles.title}>Place Your Order</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.summary}>
          <p style={styles.summaryLabel}>Order Summary</p>
          {items.map(i => (
            <div key={i.id} style={styles.summaryRow}>
              <span>{i.emoji} {i.name} × {i.quantity}</span>
              <span style={{ fontWeight: 600 }}>${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={styles.summaryTotal}>
            <span>Total</span>
            <span style={styles.totalAmt}>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Name *</label>
            <input
              style={styles.input}
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>
          <div style={styles.row}>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Email</label>
              <input
                style={styles.input}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="email@example.com"
              />
            </div>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Phone</label>
              <input
                style={styles.input}
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 234 567 8900"
              />
            </div>
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Special Notes</label>
            <textarea
              style={{ ...styles.input, minHeight: 72, resize: 'vertical' }}
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Allergies, preferences, or special requests..."
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? 'Placing Order...' : `Confirm Order • $${totalPrice.toFixed(2)}`}
          </button>
        </form>
      </div>
    </>
  )
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.6)',
    zIndex: 300,
  },
  modal: {
    position: 'fixed',
    top: '50%', left: '50%',
    transform: 'translate(-50%, -50%)',
    background: '#FDF6EC',
    borderRadius: 20,
    width: 520,
    maxWidth: '95vw',
    maxHeight: '90vh',
    overflow: 'auto',
    zIndex: 301,
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    background: '#5C3317',
    borderRadius: '20px 20px 0 0',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    color: '#D4A96A',
    fontSize: '1.35rem',
    fontWeight: 700,
  },
  closeBtn: {
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: '#fff',
    cursor: 'pointer',
    fontSize: '1rem',
    padding: '4px 10px',
    borderRadius: 6,
  },
  summary: {
    background: '#fff',
    margin: 20,
    borderRadius: 12,
    padding: 16,
    border: '1px solid #E8D5BC',
  },
  summaryLabel: {
    fontWeight: 700,
    color: '#5C3317',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: 10,
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.88rem',
    color: '#5C4033',
    padding: '4px 0',
    borderBottom: '1px dashed #F0E0CC',
  },
  summaryTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    marginTop: 10,
    fontWeight: 700,
    color: '#2C1A0E',
  },
  totalAmt: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.1rem',
    color: '#5C3317',
  },
  form: {
    padding: '0 20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  },
  field: { display: 'flex', flexDirection: 'column', gap: 5 },
  row: { display: 'flex', gap: 12 },
  label: { fontSize: '0.82rem', fontWeight: 600, color: '#5C4033' },
  input: {
    padding: '10px 14px',
    borderRadius: 8,
    border: '1.5px solid #E8D5BC',
    background: '#fff',
    fontSize: '0.9rem',
    color: '#2C1A0E',
    outline: 'none',
    width: '100%',
    transition: 'border 0.2s',
  },
  error: {
    background: '#FFF0F0',
    border: '1px solid #FFD5D5',
    color: '#B54343',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: '0.85rem',
  },
  submitBtn: {
    background: '#5C3317',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: 10,
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 4,
    transition: 'background 0.2s',
  },
}
