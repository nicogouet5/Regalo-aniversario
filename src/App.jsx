import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PhotoCarousel from './components/PhotoCarousel'
import Welcome from './screens/Welcome'
import Budget from './screens/Budget'
import Results from './screens/Results'
import Success from './screens/Success'
import { WISH_LIST } from './data/wishlist'

const variants = {
  enter: dir => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.38, ease: [0.2, 0, 0.2, 1] } },
  exit: dir => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.28, ease: [0.2, 0, 0.2, 1] } }),
}

const SCREENS = ['welcome', 'budget', 'results', 'success']

export default function App() {
  const [screen, setScreen] = useState('welcome')
  const [direction, setDirection] = useState(1)
  const [budget, setBudget] = useState(100000)
  const [cart, setCart] = useState([])

  function navigate(to, dir) {
    const autoDir = dir ?? (SCREENS.indexOf(to) > SCREENS.indexOf(screen) ? 1 : -1)
    setDirection(autoDir)
    setScreen(to)
  }

  function toggleCart(id) {
    const product = WISH_LIST.find(p => p.id === id)
    setCart(prev =>
      prev.some(p => p.id === id)
        ? prev.filter(p => p.id !== id)
        : [...prev, product]
    )
  }

  function addCombo(ids) {
    const products = ids.map(id => WISH_LIST.find(p => p.id === id))
    setCart(products)
  }

  function confirmSelection() {
    navigate('success')
  }

  function restart() {
    setCart([])
    setBudget(100000)
    navigate('welcome', -1)
  }

  const screenProps = { navigate, budget, setBudget, cart, toggleCart, addCombo, confirmSelection, restart }

  const screenMap = {
    welcome: <Welcome key="welcome" {...screenProps} />,
    budget: <Budget key="budget" {...screenProps} />,
    results: <Results key="results" {...screenProps} />,
    success: <Success key="success" {...screenProps} />,
  }

  return (
    <div className="app-shell">
      <PhotoCarousel />
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={screen}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          style={{ position: 'absolute', inset: 0, zIndex: 1 }}
        >
          {screenMap[screen]}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
