import { useRef } from 'react'
import { motion } from 'framer-motion'

const MIN = 20000
const MAX = 200000
const STEP = 5000
const QUICK = [20000, 50000, 100000, 150000, 200000]

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

function toPct(v) {
  return ((v - MIN) / (MAX - MIN)) * 100
}

export default function Budget({ navigate, budget, setBudget }) {
  const sliderRef = useRef(null)

  function handleSlider(e) {
    const v = Number(e.target.value)
    setBudget(v)
    e.target.style.setProperty('--pct', toPct(v) + '%')
  }

  function handleChip(v) {
    setBudget(v)
    if (sliderRef.current) {
      sliderRef.current.value = v
      sliderRef.current.style.setProperty('--pct', toPct(v) + '%')
    }
  }

  return (
    <div className="screen" style={{ justifyContent: 'space-between' }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="eyebrow" style={{ marginBottom: 8 }}>Paso 1 de 2</p>
        <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.2, marginBottom: 6 }}>
          ¿Cuánto amor<br />traes hoy? 💰
        </h1>
        <p style={{ color: 'var(--text-2)', fontSize: 15 }}>
          Mueve el slider para elegir tu presupuesto.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        style={{ textAlign: 'center', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 6 }}
      >
        <div className="display">{fmt(budget)}</div>
        <p style={{ color: 'var(--text-3)', fontSize: 13 }}>pesos chilenos</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.45 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
      >
        <div className="glass" style={{ padding: '22px 18px 18px' }}>
          <input
            ref={sliderRef}
            type="range"
            min={MIN}
            max={MAX}
            step={STEP}
            defaultValue={budget}
            onChange={handleSlider}
            style={{ '--pct': toPct(budget) + '%' }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: 'var(--text-3)' }}>
            <span>{fmt(MIN)}</span>
            <span>{fmt(MAX)}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {QUICK.map(v => (
            <button
              key={v}
              onClick={() => handleChip(v)}
              style={{
                flex: '1 0 auto',
                minWidth: 56,
                padding: '11px 6px',
                borderRadius: 13,
                border: `1px solid ${budget === v ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.18)'}`,
                background: budget === v ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.07)',
                color: '#fff',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.15s',
              }}
            >
              {v >= 1000 ? `$${v / 1000}k` : fmt(v)}
            </button>
          ))}
        </div>

        <button className="btn btn-primary" onClick={() => navigate('results')}>
          Ver qué me puedes regalar 🎁
        </button>
        <button className="btn btn-ghost" onClick={() => navigate('welcome', -1)}>
          ← Volver
        </button>
      </motion.div>
    </div>
  )
}
