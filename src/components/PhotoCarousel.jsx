import { useState, useEffect } from 'react'
import { PHOTOS } from '../data/photos'

export default function PhotoCarousel() {
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    if (PHOTOS.length < 2) return
    const id = setInterval(() => {
      setFading(true)
      setTimeout(() => {
        setIndex(i => (i + 1) % PHOTOS.length)
        setFading(false)
      }, 1200)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const next = (index + 1) % PHOTOS.length

  return (
    <div style={styles.wrap}>
      {/* bottom layer: next photo, always visible */}
      <div
        style={{
          ...styles.layer,
          backgroundImage: `url(${PHOTOS[next]})`,
        }}
      />
      {/* top layer: current photo, fades out to reveal next */}
      <div
        style={{
          ...styles.layer,
          backgroundImage: `url(${PHOTOS[index]})`,
          opacity: fading ? 0 : 1,
          transition: fading ? 'opacity 1.2s ease-in-out' : 'none',
        }}
      />
      {/* overlay */}
      <div style={styles.overlay} />
    </div>
  )
}

const styles = {
  wrap: {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    maxWidth: '430px',
    margin: '0 auto',
    overflow: 'hidden',
  },
  layer: {
    position: 'absolute',
    inset: 0,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    background: 'rgba(0, 0, 0, 0.45)',
  },
}
