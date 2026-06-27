import { motion } from 'framer-motion'
import { CATEGORY_EMOJI } from '../data/wishlist'

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

export default function ComboCard({ combo, budget, onAdd, index = 0 }) {
  const leftover = budget - combo.total

  return (
    <motion.div
      className="glass"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35 }}
      style={{ padding: 16 }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
        <span style={{ fontWeight: 700, fontSize: 15 }}>✨ Combo {index + 1}</span>
        <span style={{ fontSize: 12, color: 'var(--success)', fontWeight: 600 }}>
          Te sobran {fmt(leftover)}
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 13 }}>
        {combo.items.map(p => (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={styles.icon}>
              {p.image
                ? <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                : CATEGORY_EMOJI[p.category] ?? '🎁'
              }
            </div>
            <span style={{ flex: 1, fontSize: 13 }}>{p.name}</span>
            <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(p.price)}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 11, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>Total: {fmt(combo.total)}</span>
        <button
          onClick={() => onAdd(combo.items.map(p => p.id))}
          style={styles.chooseBtn}
        >
          Elegir combo
        </button>
      </div>
    </motion.div>
  )
}

const styles = {
  icon: {
    width: 38,
    height: 38,
    borderRadius: 11,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 19,
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.12)',
    flexShrink: 0,
    overflow: 'hidden',
  },
  chooseBtn: {
    padding: '9px 16px',
    borderRadius: 11,
    fontSize: 13,
    fontWeight: 600,
    border: 'none',
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'transform 0.12s',
  },
}
