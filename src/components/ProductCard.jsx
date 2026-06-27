import { motion } from 'framer-motion'
import { CATEGORY_EMOJI } from '../data/wishlist'

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

export default function ProductCard({ product, budget, inCart, onToggle, index = 0 }) {
  const over = product.price > budget

  return (
    <motion.div
      className="glass"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: over ? 0.38 : 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35 }}
      style={{ padding: 14, display: 'flex', gap: 13 }}
    >
      <div style={styles.thumb}>
        {product.image
          ? <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : CATEGORY_EMOJI[product.category] ?? '🎁'
        }
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
          {product.category}
        </p>
        <p style={{ fontSize: 16, fontWeight: 600, margin: '2px 0 3px', lineHeight: 1.25 }}>
          {product.name}
        </p>
        <p style={{ fontSize: 17, fontWeight: 700, color: '#fff' }}>
          {fmt(product.price)}
        </p>
        <div className="hearts" style={{ margin: '5px 0' }}>
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`heart ${i < product.desire ? '' : 'heart-off'}`}>❤️</span>
          ))}
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.4, marginBottom: 8 }}>
          {product.note}
        </p>
        {over && (
          <p style={{ fontSize: 11, color: 'var(--danger)', fontWeight: 600, marginBottom: 6 }}>
            Se pasa de tu presupuesto 😅
          </p>
        )}
        <div style={{ display: 'flex', gap: 8 }}>
          <a
            href={product.link}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.miniGhost}
          >
            Ver producto
          </a>
          {!over && (
            <button
              onClick={() => onToggle(product.id)}
              style={{
                ...styles.miniBtn,
                background: inCart ? 'rgba(48,209,88,0.85)' : 'rgba(255,255,255,0.15)',
                color: inCart ? '#000' : '#fff',
              }}
            >
              {inCart ? '✓ Agregado' : 'Agregar'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

const styles = {
  thumb: {
    width: 78,
    height: 78,
    flexShrink: 0,
    borderRadius: 16,
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 34,
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.12)',
  },
  miniGhost: {
    flex: 1,
    padding: '9px',
    fontSize: 13,
    borderRadius: 11,
    fontWeight: 600,
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.18)',
    color: '#fff',
    textDecoration: 'none',
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'inherit',
  },
  miniBtn: {
    flex: 1,
    padding: 9,
    fontSize: 13,
    borderRadius: 11,
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
  },
}
