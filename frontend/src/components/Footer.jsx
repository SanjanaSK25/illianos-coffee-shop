export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.brand}>
          <span style={{ fontSize: '1.5rem' }}>☕</span>
          <span style={styles.name}>Illianos Coffee Shop</span>
        </div>
        <p style={styles.tagline}>Crafted with love, served with warmth.</p>
        <p style={styles.copy}>© 2024 Illianos Coffee Shop. All rights reserved.</p>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: '#3B1F0A',
    color: 'rgba(255,255,255,0.6)',
    padding: '40px 24px',
    marginTop: 'auto',
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    alignItems: 'center',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.2rem',
    color: '#D4A96A',
    fontWeight: 700,
  },
  tagline: {
    fontSize: '0.9rem',
    fontStyle: 'italic',
    color: 'rgba(212,169,106,0.7)',
  },
  copy: {
    fontSize: '0.78rem',
    color: 'rgba(255,255,255,0.4)',
    marginTop: 4,
  },
}
