import { useState, useMemo } from 'react'
import { WISH_LIST } from '../data/wishlist'
import ProductCard from '../components/ProductCard'
import ComboCard from '../components/ComboCard'
import Cart from '../components/Cart'

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

function buildCombos(products, budget) {
  const affordable = products.filter(p => p.price <= budget)
  const combos = []

  for (let i = 0; i < affordable.length; i++)
    for (let j = i + 1; j < affordable.length; j++) {
      const total = affordable[i].price + affordable[j].price
      if (total <= budget) combos.push({ items: [affordable[i], affordable[j]], total })
    }

  for (let i = 0; i < affordable.length; i++)
    for (let j = i + 1; j < affordable.length; j++)
      for (let k = j + 1; k < affordable.length; k++) {
        const total = affordable[i].price + affordable[j].price + affordable[k].price
        if (total <= budget) combos.push({ items: [affordable[i], affordable[j], affordable[k]], total })
      }

  combos.forEach(c => {
    c.avgDesire = c.items.reduce((s, p) => s + p.desire, 0) / c.items.length
  })
  combos.sort((a, b) => b.avgDesire - a.avgDesire || b.total - a.total)

  const seen = new Set()
  return combos.filter(c => {
    const key = c.items.map(p => p.id).sort().join('-')
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }).slice(0, 6)
}

export default function Results({ navigate, budget, cart, toggleCart, addCombo, confirmSelection }) {
  const [tab, setTab] = useState('single')

  const sorted = useMemo(
    () => [...WISH_LIST].sort((a, b) => b.desire - a.desire),
    []
  )
  const combos = useMemo(() => buildCombos(WISH_LIST, budget), [budget])

  const cartTotal = cart.reduce((s, p) => s + p.price, 0)
  const leftover = budget - cartTotal
  const over = leftover < 0

  return (
    <div className="screen" style={{ paddingBottom: 120 }}>
      {/* Sticky header */}
      <div style={styles.header}>
        <button
          onClick={() => navigate('budget', -1)}
          style={styles.backBtn}
        >
          ← Cambiar presupuesto
        </button>
        <div className="glass" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', marginBottom: 10 }}>
          <div>
            <p style={styles.lbl}>Presupuesto</p>
            <p style={{ fontSize: 17, fontWeight: 700 }}>{fmt(budget)}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={styles.lbl}>Disponible</p>
            <p style={{ fontSize: 17, fontWeight: 700, color: over ? 'var(--danger)' : '#fff' }}>
              {fmt(leftover)}
            </p>
          </div>
        </div>
        <div style={styles.tabs}>
          {['single', 'combo'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                ...styles.tab,
                color: tab === t ? '#fff' : 'rgba(255,255,255,0.50)',
                borderBottom: tab === t ? '2px solid #fff' : '2px solid transparent',
              }}
            >
              {t === 'single' ? 'Individuales' : 'Combos ✨'}
            </button>
          ))}
        </div>
      </div>

      {/* Lists */}
      {tab === 'single' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
          {sorted.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              budget={budget}
              inCart={cart.some(c => c.id === p.id)}
              onToggle={toggleCart}
              index={i}
            />
          ))}
        </div>
      )}

      {tab === 'combo' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 16 }}>
          {combos.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '50px 20px', color: 'rgba(255,255,255,0.50)' }}>
              <div style={{ fontSize: 44, marginBottom: 10 }}>🤏</div>
              <p style={{ fontSize: 15, lineHeight: 1.6 }}>
                Con este presupuesto no alcanza para combos.<br />
                ¡Sube un poquito el monto o elige individual!
              </p>
            </div>
          ) : (
            combos.map((c, i) => (
              <ComboCard
                key={i}
                combo={c}
                budget={budget}
                onAdd={addCombo}
                index={i}
              />
            ))
          )}
        </div>
      )}

      <Cart
        cart={cart}
        budget={budget}
        onRemove={toggleCart}
        onConfirm={confirmSelection}
      />
    </div>
  )
}

const styles = {
  header: {
    position: 'sticky',
    top: -52,
    zIndex: 10,
    marginTop: -52,
    paddingTop: 52,
    paddingBottom: 2,
    background: 'linear-gradient(180deg, rgba(0,0,0,0.7) 70%, transparent)',
    backdropFilter: 'blur(6px)',
    marginLeft: -22,
    marginRight: -22,
    paddingLeft: 22,
    paddingRight: 22,
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: 'rgba(255,255,255,0.65)',
    fontSize: 14,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    padding: '8px 0',
    marginBottom: 10,
  },
  lbl: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(255,255,255,0.45)', marginBottom: 2 },
  tabs: { display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.10)', marginBottom: 0 },
  tab: {
    flex: 1,
    padding: '12px 0',
    background: 'none',
    border: 'none',
    fontSize: 15,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'inherit',
    transition: 'color 0.2s, border-color 0.2s',
  },
}
