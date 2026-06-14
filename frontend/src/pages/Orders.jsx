import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

const API = 'http://localhost:8000'

const STATUS_STEPS = ['pending', 'preparing', 'ready', 'completed']

function StatusBadge({ status }) {
  return (
    <span className={`badge badge-${status}`} style={{ fontSize: '0.78rem', padding: '4px 12px' }}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

function StatusTracker({ status }) {
  const idx = STATUS_STEPS.indexOf(status)
  if (status === 'cancelled') return (
    <div style={{ padding: '8px 0', color: '#B54343', fontSize: '0.85rem', fontWeight: 600 }}>
      ✕ Order cancelled
    </div>
  )
  return (
    <div style={styles.tracker}>
      {STATUS_STEPS.map((step, i) => (
        <div key={step} style={{ display: 'flex', alignItems: 'center', flex: i < STATUS_STEPS.length - 1 ? 1 : 'none' }}>
          <div style={{
            ...styles.stepDot,
            ...(i <= idx ? styles.stepDotActive : {}),
          }}>
            {i <= idx ? '✓' : i + 1}
          </div>
          <div style={{ marginLeft: 4, marginRight: i < STATUS_STEPS.length - 1 ? 0 : 0 }}>
            <p style={{ ...styles.stepLabel, ...(i <= idx ? styles.stepLabelActive : {}) }}>
              {step.charAt(0).toUpperCase() + step.slice(1)}
            </p>
          </div>
          {i < STATUS_STEPS.length - 1 && (
            <div style={{ ...styles.stepLine, ...(i < idx ? styles.stepLineActive : {}), flex: 1, margin: '0 8px' }} />
          )}
        </div>
      ))}
    </div>
  )
}

function OrderCard({ order, highlight }) {
  const [expanded, setExpanded] = useState(highlight)
  const date = new Date(order.created_at).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })

  return (
    <div style={{ ...styles.orderCard, ...(highlight ? styles.orderCardHighlight : {}) }}>
      <div style={styles.orderHeader} onClick={() => setExpanded(e => !e)}>
        <div>
          <div style={styles.orderTopRow}>
            <span style={styles.orderId}>Order #{order.id}</span>
            <StatusBadge status={order.status} />
          </div>
          <p style={styles.orderMeta}>
            {order.customer_name} · {date}
          </p>
        </div>
        <div style={styles.orderRight}>
          <span style={styles.orderTotal}>${order.total_amount.toFixed(2)}</span>
          <span style={styles.expandArrow}>{expanded ? '▲' : '▼'}</span>
        </div>
      </div>

      {expanded && (
        <div style={styles.orderBody}>
          <StatusTracker status={order.status} />

          <div style={styles.orderItems}>
            {order.items.map(item => (
              <div key={item.id} style={styles.orderItem}>
                <span style={{ fontSize: '1.2rem' }}>{item.menu_item.emoji}</span>
                <span style={styles.orderItemName}>{item.menu_item.name}</span>
                <span style={styles.orderItemQty}>× {item.quantity}</span>
                <span style={styles.orderItemPrice}>${(item.unit_price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          {order.notes && (
            <p style={styles.orderNotes}>📝 {order.notes}</p>
          )}

          <div style={styles.orderFooter}>
            <span style={{ color: '#9E8070', fontSize: '0.82rem' }}>
              {order.customer_email && `✉ ${order.customer_email}`}
              {order.customer_email && order.customer_phone && ' · '}
              {order.customer_phone && `📞 ${order.customer_phone}`}
            </span>
            <span style={styles.orderFinalTotal}>Total: ${order.total_amount.toFixed(2)}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchParams] = useSearchParams()
  const highlightId = parseInt(searchParams.get('highlight') || '0')

  useEffect(() => {
    fetch(`${API}/orders`)
      .then(r => r.json())
      .then(setOrders)
      .catch(() => setError('Could not load orders. Make sure the backend is running.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div className="container">
          <h1 style={styles.title}>Order History</h1>
          <p style={styles.subtitle}>Track your orders and see their status</p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 60 }}>
        {loading && <div className="spinner" />}

        {error && (
          <div style={styles.errorBox}>
            <span style={{ fontSize: '2rem' }}>⚠️</span>
            <p style={{ color: '#B54343', fontWeight: 600 }}>{error}</p>
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div style={styles.empty}>
            <span style={{ fontSize: '4rem' }}>📋</span>
            <h3 style={{ fontFamily: "'Playfair Display', serif", color: '#5C3317', fontSize: '1.3rem' }}>
              No orders yet
            </h3>
            <p style={{ color: '#9E8070' }}>Place your first order from the menu!</p>
          </div>
        )}

        {!loading && !error && orders.length > 0 && (
          <div style={styles.list}>
            <p style={styles.resultCount}>{orders.length} order{orders.length !== 1 ? 's' : ''} found</p>
            {orders.map(order => (
              <OrderCard
                key={order.id}
                order={order}
                highlight={order.id === highlightId}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  page: { minHeight: '100vh' },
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
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: { color: 'rgba(212,169,106,0.85)', fontSize: '1.05rem' },
  list: { display: 'flex', flexDirection: 'column', gap: 16 },
  resultCount: { fontSize: '0.85rem', color: '#9E8070', marginBottom: 8 },
  orderCard: {
    background: '#fff',
    borderRadius: 14,
    border: '1.5px solid #E8D5BC',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(92,51,23,0.06)',
    transition: 'box-shadow 0.2s',
  },
  orderCardHighlight: {
    border: '2px solid #D4A96A',
    boxShadow: '0 0 0 3px rgba(212,169,106,0.2)',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    cursor: 'pointer',
    background: '#FDFAF5',
  },
  orderTopRow: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 },
  orderId: { fontFamily: "'Playfair Display', serif", fontSize: '1rem', fontWeight: 700, color: '#2C1A0E' },
  orderMeta: { fontSize: '0.82rem', color: '#9E8070' },
  orderRight: { display: 'flex', alignItems: 'center', gap: 14 },
  orderTotal: { fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', fontWeight: 700, color: '#5C3317' },
  expandArrow: { color: '#9E8070', fontSize: '0.75rem' },
  orderBody: {
    padding: '16px 20px',
    borderTop: '1px solid #F0E0CC',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  },
  tracker: { display: 'flex', alignItems: 'center', gap: 0 },
  stepDot: {
    width: 28, height: 28,
    borderRadius: '50%',
    background: '#F0E0CC',
    color: '#9E8070',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '0.7rem', fontWeight: 700, flexShrink: 0,
  },
  stepDotActive: { background: '#5C3317', color: '#fff' },
  stepLabel: { fontSize: '0.7rem', color: '#9E8070', marginTop: 2, whiteSpace: 'nowrap' },
  stepLabelActive: { color: '#5C3317', fontWeight: 600 },
  stepLine: { height: 2, background: '#F0E0CC', borderRadius: 1 },
  stepLineActive: { background: '#5C3317' },
  orderItems: { display: 'flex', flexDirection: 'column', gap: 8 },
  orderItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '8px 12px',
    background: '#FDF6EC',
    borderRadius: 8,
  },
  orderItemName: { flex: 1, fontSize: '0.88rem', color: '#2C1A0E', fontWeight: 500 },
  orderItemQty: { fontSize: '0.82rem', color: '#9E8070' },
  orderItemPrice: { fontSize: '0.88rem', fontWeight: 700, color: '#5C3317' },
  orderNotes: {
    background: '#FFFBF0',
    border: '1px solid #F0E0CC',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: '0.85rem',
    color: '#5C4033',
  },
  orderFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTop: '1px dashed #F0E0CC',
  },
  orderFinalTotal: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1rem',
    fontWeight: 700,
    color: '#5C3317',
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
  empty: {
    textAlign: 'center',
    padding: 80,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
  },
}
