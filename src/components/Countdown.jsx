import { useState, useEffect } from 'react'

const TARGET = Date.UTC(2026, 6, 4, 4, 0, 0) // 4 julio 2026 00:00 CLT (UTC-4)

function getTimeLeft() {
  const diff = Math.max(0, TARGET - Date.now())
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  }
}

const pad = n => String(n).padStart(2, '0')

export default function Countdown() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { val: time.d, label: 'Días' },
    { val: time.h, label: 'Horas' },
    { val: time.m, label: 'Min' },
    { val: time.s, label: 'Seg' },
  ]

  return (
    <div style={styles.wrap}>
      {units.map(({ val, label }) => (
        <div key={label} className="glass" style={styles.box}>
          <div style={styles.num}>{pad(val)}</div>
          <div style={styles.label}>{label}</div>
        </div>
      ))}
    </div>
  )
}

const styles = {
  wrap: { display: 'flex', gap: 8 },
  box: { flex: 1, padding: '14px 6px', textAlign: 'center' },
  num: { fontSize: 28, fontWeight: 700, color: '#fff', letterSpacing: -1 },
  label: { fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.55)', marginTop: 4 },
}
