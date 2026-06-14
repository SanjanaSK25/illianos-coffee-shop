import { useNavigate } from 'react-router-dom'

const FEATURES = [
  { emoji: '☕', title: 'Artisan Coffee', desc: 'Sourced from the finest estates, roasted to perfection' },
  { emoji: '🫖', title: 'Authentic Chai', desc: 'Traditional recipes with hand-picked spices' },
  { emoji: '🍵', title: 'Ceremonial Matcha', desc: 'Premium Japanese matcha, whisked with care' },
  { emoji: '🥐', title: 'Fresh Pastries', desc: 'Baked daily in our kitchen every morning' },
]

const CATEGORIES = [
  { name: 'Coffee', emoji: '☕', desc: 'Espresso, Latte, Cold Brew & more', count: 7, color: '#4A2E1A' },
  { name: 'Chai', emoji: '🫖', desc: 'Masala, Ginger, Kashmiri & more', count: 5, color: '#7A3B1E' },
  { name: 'Matcha', emoji: '🍵', desc: 'Lattes, Iced, Frappuccino & more', count: 4, color: '#3A6B3A' },
  { name: 'Specials', emoji: '✨', desc: 'Signature drinks & seasonal specials', count: 5, color: '#8B4B00' },
  { name: 'Pastries', emoji: '🥐', desc: 'Fresh-baked goods every morning', count: 5, color: '#6B3A20' },
]

export default function Home() {
  const navigate = useNavigate()

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroEyebrow}>Welcome to</p>
          <h1 style={styles.heroTitle}>Illianos<br />Coffee Shop</h1>
          <p style={styles.heroSub}>
            Where every cup tells a story. Experience the finest coffee, chai, and matcha crafted with passion.
          </p>
          <div style={styles.heroBtns}>
            <button style={styles.heroPrimary} onClick={() => navigate('/menu')}>
              Explore Menu
            </button>
            <button style={styles.heroSecondary} onClick={() => navigate('/orders')}>
              Track Orders
            </button>
          </div>
        </div>
        <div style={styles.heroVisual}>
          <div style={styles.heroCircle}>
            <span style={{ fontSize: '7rem' }}>☕</span>
          </div>
          <div style={styles.floatBadge1}>🫖 Chai</div>
          <div style={styles.floatBadge2}>🍵 Matcha</div>
          <div style={styles.floatBadge3}>🥐 Fresh Pastries</div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.features}>
        <div className="container">
          <div style={styles.featureGrid}>
            {FEATURES.map(f => (
              <div key={f.title} style={styles.featureCard}>
                <span style={styles.featureEmoji}>{f.emoji}</span>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={styles.categories}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Our Menu</h2>
            <p style={styles.sectionSub}>Discover our carefully curated selection of beverages and treats</p>
          </div>
          <div style={styles.catGrid}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.name}
                style={{ ...styles.catCard, background: cat.color }}
                onClick={() => navigate('/menu')}
              >
                <span style={styles.catEmoji}>{cat.emoji}</span>
                <h3 style={styles.catName}>{cat.name}</h3>
                <p style={styles.catDesc}>{cat.desc}</p>
                <span style={styles.catCount}>{cat.count} items</span>
              </button>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <button style={styles.menuBtn} onClick={() => navigate('/menu')}>
              View Full Menu →
            </button>
          </div>
        </div>
      </section>

      {/* Story */}
      <section style={styles.story}>
        <div className="container">
          <div style={styles.storyInner}>
            <div style={styles.storyLeft}>
              <div style={styles.storyEmojis}>
                <span>☕</span><span>🫖</span><span>🍵</span>
              </div>
            </div>
            <div style={styles.storyRight}>
              <h2 style={styles.storyTitle}>Our Story</h2>
              <p style={styles.storyText}>
                Illianos Coffee Shop was born from a simple belief — that a great cup of coffee can transform your day.
                Founded in 2018, we've been serving our community with carefully sourced beans, traditional chai recipes,
                and ceremonial-grade matcha ever since.
              </p>
              <p style={styles.storyText}>
                Every item on our menu is crafted with intention. From our bold espresso shots to our aromatic masala chai,
                we pour our heart into each cup we serve.
              </p>
              <button style={styles.storyBtn} onClick={() => navigate('/menu')}>
                Order Now
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    background: 'linear-gradient(135deg, #3B1F0A 0%, #5C3317 50%, #7A4A28 100%)',
    minHeight: '88vh',
    display: 'flex',
    alignItems: 'center',
    padding: '60px 24px',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContent: {
    maxWidth: 1200,
    margin: '0 auto',
    flex: 1,
    zIndex: 1,
  },
  heroEyebrow: {
    color: '#D4A96A',
    fontWeight: 600,
    fontSize: '1rem',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  heroTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 'clamp(3rem, 8vw, 5.5rem)',
    fontWeight: 700,
    color: '#FFFFFF',
    lineHeight: 1.05,
    marginBottom: 24,
  },
  heroSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: '1.15rem',
    maxWidth: 480,
    lineHeight: 1.7,
    marginBottom: 36,
  },
  heroBtns: { display: 'flex', gap: 14, flexWrap: 'wrap' },
  heroPrimary: {
    background: '#D4A96A',
    color: '#3B1F0A',
    border: 'none',
    padding: '14px 32px',
    borderRadius: 10,
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    letterSpacing: '0.3px',
  },
  heroSecondary: {
    background: 'transparent',
    color: '#D4A96A',
    border: '2px solid rgba(212,169,106,0.5)',
    padding: '14px 32px',
    borderRadius: 10,
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  heroVisual: {
    position: 'relative',
    width: 320,
    height: 320,
    flexShrink: 0,
    display: 'none',
  },
  heroCircle: {
    width: 260,
    height: 260,
    borderRadius: '50%',
    background: 'rgba(212,169,106,0.15)',
    border: '2px solid rgba(212,169,106,0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '30px auto',
  },
  floatBadge1: {
    position: 'absolute', top: 20, right: 0,
    background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
    border: '1px solid rgba(212,169,106,0.3)',
    color: '#D4A96A', borderRadius: 20, padding: '6px 14px', fontSize: '0.85rem', fontWeight: 600,
  },
  floatBadge2: {
    position: 'absolute', bottom: 60, right: -20,
    background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
    border: '1px solid rgba(212,169,106,0.3)',
    color: '#D4A96A', borderRadius: 20, padding: '6px 14px', fontSize: '0.85rem', fontWeight: 600,
  },
  floatBadge3: {
    position: 'absolute', bottom: 10, left: 20,
    background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
    border: '1px solid rgba(212,169,106,0.3)',
    color: '#D4A96A', borderRadius: 20, padding: '6px 14px', fontSize: '0.85rem', fontWeight: 600,
  },
  features: {
    padding: '64px 0',
    background: '#fff',
    borderBottom: '1px solid #F0E0CC',
  },
  featureGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: 24,
  },
  featureCard: {
    textAlign: 'center',
    padding: '28px 20px',
    borderRadius: 16,
    background: '#FDF6EC',
    border: '1px solid #F0E0CC',
  },
  featureEmoji: { fontSize: '2.4rem', display: 'block', marginBottom: 12 },
  featureTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#2C1A0E',
    marginBottom: 8,
  },
  featureDesc: { fontSize: '0.85rem', color: '#7A5C44', lineHeight: 1.6 },
  categories: { padding: '72px 0', background: '#FDF6EC' },
  sectionHeader: { textAlign: 'center', marginBottom: 44 },
  sectionTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2.4rem',
    fontWeight: 700,
    color: '#2C1A0E',
    marginBottom: 12,
  },
  sectionSub: { fontSize: '1rem', color: '#7A5C44', maxWidth: 500, margin: '0 auto' },
  catGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: 20,
  },
  catCard: {
    border: 'none',
    borderRadius: 16,
    padding: '28px 20px',
    cursor: 'pointer',
    textAlign: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  catEmoji: { fontSize: '2.6rem' },
  catName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.1rem',
    fontWeight: 700,
    color: '#fff',
  },
  catDesc: { fontSize: '0.78rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.4 },
  catCount: {
    marginTop: 4,
    background: 'rgba(255,255,255,0.15)',
    color: 'rgba(255,255,255,0.9)',
    borderRadius: 20,
    padding: '3px 12px',
    fontSize: '0.75rem',
    fontWeight: 600,
  },
  menuBtn: {
    background: '#5C3317',
    color: '#fff',
    border: 'none',
    padding: '13px 36px',
    borderRadius: 10,
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
  story: { padding: '80px 0', background: '#fff' },
  storyInner: {
    display: 'flex',
    gap: 60,
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  storyLeft: {
    flex: '0 0 auto',
  },
  storyEmojis: {
    display: 'flex',
    gap: 12,
    fontSize: '4rem',
    background: 'linear-gradient(135deg, #FDF0DC, #FAE5BF)',
    padding: '32px 40px',
    borderRadius: 24,
  },
  storyRight: { flex: 1, minWidth: 280 },
  storyTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '2.2rem',
    fontWeight: 700,
    color: '#2C1A0E',
    marginBottom: 20,
  },
  storyText: { fontSize: '1rem', color: '#5C4033', lineHeight: 1.8, marginBottom: 16 },
  storyBtn: {
    background: '#5C3317',
    color: '#fff',
    border: 'none',
    padding: '12px 32px',
    borderRadius: 10,
    fontSize: '0.95rem',
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 8,
  },
}
