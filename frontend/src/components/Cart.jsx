import { useState } from 'react'
import { useCart } from '../context/CartContext'
import OrderModal from './OrderModal'

export default function Cart({ isOpen, onClose }) {
  const { items, removeItem, updateQty, totalItems, totalPrice } = useCart()
  const [orderOpen, setOrderOpen] = useState(false)

  if (!isOpen) return null

  return (
    <>
      <div style={styles.overlay} onClick={onClose} />
      <div style={styles.drawer}>
        <div style={styles.header}>
          <h2 style={styles.title}>Your Cart</h2>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        {items.length === 0 ? (
          <div style={styles.empty}>
            <span style={{ fontSize: '3rem' }}>🛒</span>
            <p style={styles.emptyText}>Your cart is empty</p>
            <p style={{ color: '#9E8070', fontSize: '0.85rem' }}>Add items from the menu!</p>
          </div>
        ) : (
          <>
            <div style={styles.items}>
              {items.map(item => (
                <div key={item.id} style={styles.item}>
                  <span style={styles.itemEmoji}>{item.emoji}</span>
                  <div style={styles.itemInfo}>
                    <p style={styles.itemName}>{item.name}</p>
                    <p style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <div style={styles.qtyControls}>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.quantity - 1)}>−</button>
                    <span style={styles.qty}>{item.quantity}</span>
                    <button style={styles.qtyBtn} onClick={() => updateQty(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button style={styles.removeBtn} onClick={() => removeItem(item.id)} title="Remove">🗑</button>
                </div>
              ))}
            </div>

            <div style={styles.footer}>
              <div style={styles.totalRow}>
                <span style={styles.totalLabel}>Total ({totalItems} items)</span>
                <span style={styles.totalPrice}>${totalPrice.toFixed(2)}</span>
              </div>
              <button
                style={styles.checkoutBtn}
                onClick={() => { setOrderOpen(true) }}
              >
                Place Order →
              </button>
            </div>
          </>
        )}
      </div>

      {orderOpen && (
        <OrderModal
          onClose={() => setOrderOpen(false)}
          onSuccess={() => { setOrderOpen(false); onClose() }}
        />
      )}
    </>
  )
}

const styles = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.45)',
    zIndex: 200,
  },
  drawer: {
    position: 'fixed', top: 0, right: 0, bottom: 0,
    width: 400,
    maxWidth: '95vw',
    background: '#FDF6EC',
    zIndex: 201,
    animation: 'slideInRight 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '20px 24px',
    borderBottom: '1px solid #E8D5BC',
    background: '#5C3317',
  },
  title: {
    fontFamily: "'Playfair Display', serif",
    color: '#D4A96A',
    fontSize: '1.4rem',
    fontWeight: 700,
  },
  closeBtn: {
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: '#fff',
    fontSize: '1.1rem',
    cursor: 'pointer',
    padding: '4px 10px',
    borderRadius: 6,
  },
  empty: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    padding: 40,
  },
  emptyText: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.2rem',
    color: '#5C3317',
    fontWeight: 600,
  },
  items: {
    flex: 1,
    overflowY: 'auto',
    padding: '12px 0',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '12px 24px',
    borderBottom: '1px solid #F0E0CC',
  },
  itemEmoji: { fontSize: '1.6rem', flexShrink: 0 },
  itemInfo: { flex: 1, minWidth: 0 },
  itemName: { fontSize: '0.9rem', fontWeight: 600, color: '#2C1A0E', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  itemPrice: { fontSize: '0.85rem', color: '#5C3317', fontWeight: 700, marginTop: 2 },
  qtyControls: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: '#F5EDE0',
    borderRadius: 8,
    padding: '2px 6px',
  },
  qtyBtn: {
    background: 'none',
    border: 'none',
    fontSize: '1rem',
    fontWeight: 700,
    color: '#5C3317',
    cursor: 'pointer',
    padding: '0 4px',
    lineHeight: 1,
  },
  qty: {
    fontSize: '0.9rem',
    fontWeight: 700,
    color: '#2C1A0E',
    minWidth: 18,
    textAlign: 'center',
  },
  removeBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.95rem',
    opacity: 0.6,
    padding: '2px 4px',
  },
  footer: {
    padding: '20px 24px',
    borderTop: '2px solid #E8D5BC',
    background: '#fff',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: { fontSize: '0.95rem', color: '#5C4033', fontWeight: 500 },
  totalPrice: { fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: '#5C3317' },
  checkoutBtn: {
    width: '100%',
    background: '#5C3317',
    color: '#fff',
    border: 'none',
    padding: '14px',
    borderRadius: 10,
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    transition: 'background 0.2s',
    letterSpacing: '0.3px',
  },
}
