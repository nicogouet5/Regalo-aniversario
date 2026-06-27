import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function fmt(n) {
  return '$' + n.toLocaleString('es-CL')
}

function launchConfetti(container) {
  const colors = ['#ffffff', '#d0d0d0', '#30D158', '#FF9F0A', '#a855f7', '#ec4899']
  for (let i = 0; i < 100; i++) {
    const el = document.createElement('div')
    const size = 6 + Math.random() * 6
    el.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size * 1.5}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      left: ${Math.random() * 100}%;
      top: -20px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      animation: confetti-fall ${2 + Math.random() * 2.5}s linear ${Math.random() * 0.5}s forwards;
      opacity: 0.9;
      pointer-events: none;
    `
    container.appendChild(el)
  }
  setTimeout(() => { container.innerHTML = '' }, 5500)
}

export default function Success({ cart, budget, restart }) {
  const confettiRef = useRef(null)
  const total = cart.reduce((s, p) => s + p.price, 0)

  useEffect(() => {
    if (confettiRef.current) launchConfetti(confettiRef.current)
  }, [])

  return (
    <>
      {/* Confetti layer — sits above photo but below content */}
      <div
        ref={confettiRef}
        style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none', overflow: 'hidden', maxWidth: 430, margin: '0 auto' }}
      />

      <div className="screen" style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', gap: 20, zIndex: 3 }}>
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 16, delay: 0.1 }}
          style={{ fontSize: 68 }}
        >
          🎉
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
        >
          <h1 style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.15, marginBottom: 12 }}>
            ¡Decisión tomada!
          </h1>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.80)', lineHeight: 1.6, maxWidth: 300 }}>
            Ya sé que me espera algo increíble...<br />
            <strong>¡no puedo esperar!</strong><br />
            Te amo, Gibby 💖
          </p>
        </motion.div>

        <motion.div
          className="glass"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          style={{ width: '100%', padding: '18px 20px', textAlign: 'left' }}
        >
          {cart.map(p => (
            <div
              key={p.id}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: '1px dashed rgba(255,255,255,0.10)' }}
            >
              <span style={{ fontSize: 14 }}>{p.name}</span>
              <span style={{ fontSize: 14, fontWeight: 600 }}>{fmt(p.price)}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.15)', fontWeight: 700, fontSize: 17 }}>
            <span>Total</span>
            <span>{fmt(total)}</span>
          </div>
        </motion.div>

        <motion.button
          className="btn btn-ghost"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          onClick={restart}
        >
          Empezar de nuevo 🔄
        </motion.button>
      </div>
    </>
  )
}
