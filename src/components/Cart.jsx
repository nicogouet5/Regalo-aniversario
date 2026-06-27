import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CATEGORY_EMOJI } from '../data/wishlist'

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

export default function Cart({ cart, budget, onRemove, onConfirm }) {
  const [open, setOpen] = useState(false)

  const total = cart.reduce((sum, p) => sum + p.price, 0)
  const leftover = budget - total
  const over = leftover < 0

  if (cart.length === 0) return null

  return (
    <>
      {/* FAB */}
      <AnimatePresence>
        <motion.button
          key="fab"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          onClick={() => setOpen(true)}
          style={styles.fab}
        >
          <div style={styles.fabLeft}>
            <span style={styles.badge}>{cart.length}</span>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>Ver mi selección</span>
          </div>
          <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>{fmt(total)}</span>
        </motion.button>
      </AnimatePresence>

      {/* Overlay + Bottom Sheet */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              style={styles.overlay}
            />
            <motion.div
              key="sheet"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              style={styles.sheet}
            >
              <div style={styles.grabber} />
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Tu selección 🛍️</h3>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', marginBottom: 14 }}>
                Esto es lo que me vas a regalar 👀
              </p>

              <div style={{ overflowY: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
                {cart.map(p => (
                  <div key={p.id} style={styles.item}>
                    <div style={styles.itemIcon}>
                      {p.image
                        ? <img src={p.image} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        : CATEGORY_EMOJI[p.category] ?? '🎁'
                      }
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</p>
                      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.60)' }}>{fmt(p.price)}</p>
                    </div>
                    <button onClick={() => onRemove(p.id)} style={styles.removeBtn}>×</button>
                  </div>
                ))}
              </div>

              <div style={styles.summary}>
                <div style={styles.sumRow}>
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>Presupuesto</span>
                  <span>{fmt(budget)}</span>
                </div>
                <div style={styles.sumRow}>
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>Total selección</span>
                  <span>{fmt(total)}</span>
                </div>
                <div style={{ ...styles.sumRow, borderTop: '1px solid rgba(255,255,255,0.12)', marginTop: 6, paddingTop: 11, fontWeight: 700, fontSize: 16 }}>
                  <span>{over ? 'Te falta' : 'Te sobra'}</span>
                  <span style={{ color: over ? 'var(--danger)' : 'var(--success)' }}>{fmt(Math.abs(leftover))}</span>
                </div>
              </div>

              <button
                className="btn btn-primary"
                disabled={over}
                onClick={() => { setOpen(false); onConfirm() }}
              >
                {over ? 'Te pasaste del presupuesto 😬' : 'Confirmar selección 💖'}
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

const styles = {
  fab: {
    position: 'fixed',
    bottom: 18,
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 44px)',
    maxWidth: 386,
    zIndex: 20,
    padding: '15px 18px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(135deg, rgba(48,209,88,0.90), rgba(30,160,60,0.85))',
    border: '1px solid rgba(255,255,255,0.18)',
    borderRadius: 18,
    boxShadow: '0 16px 40px rgba(48,209,88,0.30)',
    cursor: 'pointer',
    fontFamily: 'inherit',
  },
  fabLeft: { display: 'flex', alignItems: 'center', gap: 11 },
  badge: {
    background: '#fff',
    color: '#000',
    fontWeight: 700,
    width: 26,
    height: 26,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 14,
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    backdropFilter: 'blur(4px)',
    zIndex: 30,
    maxWidth: 430,
    margin: '0 auto',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
  },
  sheet: {
    position: 'fixed',
    bottom: 0,
    left: '50%',
    transform: 'translateX(-50%)',
    width: '100%',
    maxWidth: 430,
    zIndex: 40,
    background: 'rgba(18,18,26,0.97)',
    backdropFilter: 'blur(24px)',
    borderRadius: '26px 26px 0 0',
    border: '1px solid rgba(255,255,255,0.12)',
    borderBottom: 'none',
    padding: '12px 20px 36px',
    maxHeight: '82dvh',
    display: 'flex',
    flexDirection: 'column',
  },
  grabber: { width: 44, height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.2)', margin: '4px auto 16px' },
  item: {
    display: 'flex',
    alignItems: 'center',
    gap: 11,
    padding: 11,
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: 14,
  },
  itemIcon: {
    width: 40,
    height: 40,
    borderRadius: 11,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    background: 'rgba(255,255,255,0.06)',
    flexShrink: 0,
    overflow: 'hidden',
  },
  removeBtn: {
    background: 'rgba(255,59,48,0.15)',
    border: '1px solid rgba(255,59,48,0.3)',
    color: '#ff9a9a',
    width: 32,
    height: 32,
    borderRadius: 10,
    fontSize: 20,
    cursor: 'pointer',
    flexShrink: 0,
    lineHeight: 1,
    fontFamily: 'inherit',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summary: {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.10)',
    borderRadius: 16,
    padding: 15,
    marginBottom: 16,
  },
  sumRow: { display: 'flex', justifyContent: 'space-between', padding: '5px 0', fontSize: 14 },
}
