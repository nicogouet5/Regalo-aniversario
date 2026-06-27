import { motion } from 'framer-motion'
import Countdown from '../components/Countdown'

export default function Welcome({ navigate }) {
  return (
    <div className="screen" style={{ justifyContent: 'space-between' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 20 }}>
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
          style={{ fontSize: 56, lineHeight: 1 }}
        >
          👋
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <p className="eyebrow" style={{ marginBottom: 10 }}>Para ti, Gibby</p>
          <h1 style={{ fontSize: 38, fontWeight: 700, lineHeight: 1.1, marginBottom: 16 }}>
            Hola,<br />Gibby ✨
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.65, color: 'rgba(255,255,255,0.80)' }}>
            Sé que elegir el regalo perfecto es{' '}
            <strong>muy difícil</strong>... así que, como soy un amor,
            te la dejé <strong>facilita</strong> 😏
            <br /><br />
            Pon tu presupuesto y te muestro{' '}
            <strong>exactamente</strong> qué regalarme para nuestro
            aniversario. De nada. 💁‍♂️
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
      >
        <div className="glass" style={{ padding: '16px 18px' }}>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', textAlign: 'center', marginBottom: 12 }}>
            ⏳ Faltan para el <strong style={{ color: '#fff' }}>4 de julio</strong>...
          </p>
          <Countdown />
        </div>

        <button className="btn btn-primary" onClick={() => navigate('budget')}>
          Empecemos 💝
        </button>
      </motion.div>
    </div>
  )
}
