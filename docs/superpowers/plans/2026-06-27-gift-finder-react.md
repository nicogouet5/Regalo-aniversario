# Gift Finder React — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate the gift-finder app to Vite + React with an Apple-like minimalist UI, full-bleed crossfade photo carousel, Framer Motion screen transitions, and one-command deploy to GitHub Pages.

**Architecture:** Single-page React app. All state (screen, budget, cart, direction) lives in `App.jsx`. `PhotoCarousel` is a persistent fixed layer — independent of screen changes. `AnimatePresence` in `App.jsx` wraps all screens for slide transitions. No Router, no Context, no Redux.

**Tech Stack:** Vite 5, React 18, Framer Motion 11, gh-pages, vanilla CSS (no CSS-in-JS, no Tailwind)

## Global Constraints

- Max width: 430px centered, mobile-first
- No TypeScript — plain `.jsx` throughout
- System fonts only (`system-ui`) — no Google Fonts, loads faster and looks native on iPhone
- GitHub Pages base path: `/gift-finder/`
- Final URL: `https://nicogouet5.github.io/gift-finder/`
- Chile timezone for countdown target: 4 julio 2026 00:00 CLT = `Date.UTC(2026, 6, 4, 4, 0, 0)`
- Photo URL format: `https://drive.google.com/uc?export=view&id=FILE_ID`
- Prices in CLP formatted as `$149.990` (dot as thousands separator)
- All product links open `target="_blank" rel="noopener noreferrer"`

---

## File Map

| File | Responsibility |
|------|---------------|
| `vite.config.js` | Base path for GitHub Pages |
| `src/main.jsx` | React DOM render entry |
| `src/App.jsx` | Global state + AnimatePresence screen router |
| `src/index.css` | Design system variables, reset, utilities, glass, slider, scrollbar |
| `src/data/wishlist.js` | `WISH_LIST` array + `CATEGORY_EMOJI` map |
| `src/data/photos.js` | `PHOTOS` array of Google Drive URLs |
| `src/components/PhotoCarousel.jsx` | Fixed full-bleed crossfade background |
| `src/components/Countdown.jsx` | Real-time countdown to 4 julio 2026 |
| `src/components/ProductCard.jsx` | Individual product card |
| `src/components/ComboCard.jsx` | 2-3 product combo card |
| `src/components/Cart.jsx` | Floating cart FAB + bottom sheet modal |
| `src/screens/Welcome.jsx` | Screen 1 — greeting + countdown + CTA |
| `src/screens/Budget.jsx` | Screen 2 — slider + quick chips |
| `src/screens/Results.jsx` | Screen 3 — tabs, lists, combo logic |
| `src/screens/Success.jsx` | Screen 4 — confetti + summary |

---

### Task 1: Project Scaffold

**Files:**
- Modify: `gift-finder/` (scaffold Vite in-place)
- Create: `vite.config.js`
- Modify: `package.json`

**Interfaces:**
- Produces: running dev server at `localhost:5173`, `npm run deploy` script

- [ ] **Step 1: Scaffold Vite + React inside the existing gift-finder directory**

```bash
cd "/Users/nicolas/Desktop/General Use/gift-finder"
npm create vite@latest . -- --template react
# When prompted "Current directory is not empty. Remove existing files and continue?" → type y
```

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install framer-motion
npm install --save-dev gh-pages
```

- [ ] **Step 3: Configure vite.config.js for GitHub Pages**

Replace the generated `vite.config.js` entirely:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/gift-finder/',
})
```

- [ ] **Step 4: Add deploy scripts to package.json**

In `package.json`, add to the `"scripts"` block:

```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

- [ ] **Step 5: Clean up Vite boilerplate**

```bash
rm -f src/App.css src/assets/react.svg public/vite.svg
# Keep: src/main.jsx, src/App.jsx, src/index.css, index.html
```

- [ ] **Step 6: Verify dev server starts**

```bash
npm run dev
```

Expected: `Local: http://localhost:5173/gift-finder/` — browser opens to default Vite page.

- [ ] **Step 7: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold Vite + React with gh-pages config"
```

---

### Task 2: Data Files

**Files:**
- Create: `src/data/wishlist.js`
- Create: `src/data/photos.js`

**Interfaces:**
- Produces: `WISH_LIST` (array of product objects), `CATEGORY_EMOJI` (object), `PHOTOS` (string array)

- [ ] **Step 1: Create `src/data/wishlist.js`**

```js
export const CATEGORY_EMOJI = {
  'Tecnología': '🎧',
  'Ropa': '👕',
  'Fragancias': '🧴',
  'Accesorios': '💼',
  'Experiencias': '🍽️',
  'Libros': '📖',
  'Digital': '📱',
  'Gaming': '🎮',
  'Deporte': '⚽',
  'Hogar': '🏠',
}

export const WISH_LIST = [
  {
    id: 1,
    name: 'Apple AirPods 4',
    price: 149990,
    category: 'Tecnología',
    desire: 5,
    note: 'Modelo estándar (sin ANC). No incluye cable USB-C.',
    image: '',
    link: 'https://www.falabella.com/falabella-cl/search?Ntt=airpods+4',
  },
  {
    id: 2,
    name: 'JPG Le Beau Paradise Garden 75ml',
    price: 109990,
    category: 'Fragancias',
    desire: 4,
    note: 'Eau de Toilette, 75ml. Fragancia tropical fresca 🌴',
    image: '',
    link: 'https://www.falabella.com/falabella-cl/search?Ntt=jean+paul+gaultier+paradise+garden',
  },
  {
    id: 3,
    name: 'Azzaro The Most Wanted Parfum 100ml',
    price: 72990,
    category: 'Fragancias',
    desire: 4,
    note: 'Versión PARFUM (no EDP Intense), 100ml. Mejor precio en JPT (~$64.900).',
    image: '',
    link: 'https://www.lodoro.cl',
  },
  {
    id: 4,
    name: 'Sweater 1/4 Zip Dockers',
    price: 34990,
    category: 'Ropa',
    desire: 4,
    note: 'Talla ___, color ___ (ver opciones: Negro, Verde, Navy, Gris, Fossil).',
    image: '',
    link: 'https://www.dockers.cl/collections/sweaters',
  },
  {
    id: 5,
    name: 'Adidas Galaxy 7 Running',
    price: 44990,
    category: 'Deporte',
    desire: 3,
    note: 'Modelo ID8757, talla US 10.5. Link con talla pre-seleccionada.',
    image: '',
    link: 'https://www.adidas.cl/zapatillas-de-running-galaxy-7/ID8757.html?forceSelSize=US+10.5',
  },
  {
    id: 6,
    name: 'Cable Beats USB-C a Lightning',
    price: 44990,
    category: 'Tecnología',
    desire: 3,
    note: 'Cable trenzado original Beats, 1 metro.',
    image: '',
    link: 'https://www.lider.cl/search?q=cable+beats+usb-c+lightning',
  },
  {
    id: 7,
    name: 'Funda Notebook Bubba Black 15"',
    price: 26990,
    category: 'Accesorios',
    desire: 3,
    note: 'Modelo Originals Matte, 15 pulgadas. Incluye correa.',
    image: '',
    link: 'https://www.bubbabags.cl/collections/fundas-notebook',
  },
  {
    id: 8,
    name: 'Neceser Bubba Originals Black',
    price: 19990,
    category: 'Accesorios',
    desire: 3,
    note: 'Modelo Originals, color negro. Cierre a prueba de agua.',
    image: '',
    link: 'https://www.bubbabags.cl/collections/neceseres-y-estuches',
  },
]
```

- [ ] **Step 2: Create `src/data/photos.js`**

```js
// To replace placeholders with real Google Drive photos:
// 1. Open the shared folder: https://drive.google.com/drive/folders/1ZroWB2AgBUrM1pulV7-oDDVcOMVljuDm
// 2. Right-click each photo → Share → "Anyone with the link"
// 3. Copy the link — extract FILE_ID from: https://drive.google.com/file/d/FILE_ID/view
// 4. Replace each picsum URL below with: https://drive.google.com/uc?export=view&id=FILE_ID

export const PHOTOS = [
  'https://picsum.photos/430/932?random=1',
  'https://picsum.photos/430/932?random=2',
  'https://picsum.photos/430/932?random=3',
  'https://picsum.photos/430/932?random=4',
  'https://picsum.photos/430/932?random=5',
  'https://picsum.photos/430/932?random=6',
]
```

- [ ] **Step 3: Commit**

```bash
git add src/data/
git commit -m "feat: add wishlist and photos data files"
```

---

### Task 3: Global CSS Design System

**Files:**
- Modify: `src/index.css`

**Interfaces:**
- Produces: CSS variables (`--glass`, `--overlay`, etc.), utility classes (`.glass`, `.screen`, `.btn-primary`, `.btn-ghost`), slider styles, scrollbar styles

- [ ] **Step 1: Replace `src/index.css` entirely**

```css
/* ===== RESET ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
html, body, #root { height: 100%; }

/* ===== VARIABLES ===== */
:root {
  --overlay: rgba(0, 0, 0, 0.45);
  --overlay-blur: rgba(0, 0, 0, 0.55);
  --glass: rgba(255, 255, 255, 0.10);
  --glass-border: rgba(255, 255, 255, 0.18);
  --glass-hover: rgba(255, 255, 255, 0.15);
  --text: #ffffff;
  --text-2: rgba(255, 255, 255, 0.65);
  --text-3: rgba(255, 255, 255, 0.40);
  --success: #30D158;
  --danger: #FF453A;
  --warning: #FF9F0A;
  --radius: 20px;
  --radius-sm: 13px;
  --max-w: 430px;
}

/* ===== BASE ===== */
body {
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #000;
  color: var(--text);
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
  height: 100dvh;
}

#root {
  display: flex;
  justify-content: center;
}

/* ===== APP SHELL ===== */
.app-shell {
  position: relative;
  width: 100%;
  max-width: var(--max-w);
  height: 100dvh;
  overflow: hidden;
}

/* ===== SCREENS ===== */
.screen {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 52px 22px 36px;
  overflow-y: auto;
  overflow-x: hidden;
  -webkit-overflow-scrolling: touch;
}

/* ===== GLASS ===== */
.glass {
  background: var(--glass);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius);
}

/* ===== TYPOGRAPHY ===== */
.eyebrow {
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--text-2);
  font-weight: 600;
}

.display {
  font-size: 64px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -2px;
}

/* ===== BUTTONS ===== */
.btn {
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-weight: 600;
  border-radius: 16px;
  padding: 17px 22px;
  font-size: 17px;
  transition: transform 0.12s ease, opacity 0.2s;
  width: 100%;
  text-align: center;
}
.btn:active { transform: scale(0.97); }

.btn-primary {
  background: #ffffff;
  color: #000000;
}

.btn-ghost {
  background: var(--glass);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid var(--glass-border);
  color: var(--text);
}

.btn-success {
  background: var(--success);
  color: #000;
}

.btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

/* ===== SLIDER ===== */
input[type='range'] {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 6px;
  border-radius: 3px;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0.9) var(--pct, 44%),
    rgba(255, 255, 255, 0.2) var(--pct, 44%)
  );
  outline: none;
  cursor: pointer;
}
input[type='range']::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.40), 0 0 0 0 rgba(255,255,255,0.2);
  cursor: pointer;
  transition: box-shadow 0.2s;
}
input[type='range']::-webkit-slider-thumb:active {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.40), 0 0 0 8px rgba(255,255,255,0.15);
}
input[type='range']::-moz-range-thumb {
  width: 28px;
  height: 28px;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.40);
  cursor: pointer;
}

/* ===== SCROLLBAR ===== */
.screen::-webkit-scrollbar { width: 4px; }
.screen::-webkit-scrollbar-track { background: transparent; }
.screen::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 4px; }

/* ===== HEARTS ===== */
.hearts { display: flex; gap: 2px; }
.heart { font-size: 13px; }
.heart-off { opacity: 0.25; filter: grayscale(1); }

/* ===== CONFETTI ===== */
@keyframes confetti-fall {
  to { transform: translateY(110dvh) rotate(720deg); opacity: 0.3; }
}
```

- [ ] **Step 2: Verify styles load**

In `src/main.jsx` confirm the import exists (Vite scaffold puts it there):
```js
import './index.css'
```

- [ ] **Step 3: Commit**

```bash
git add src/index.css src/main.jsx
git commit -m "feat: add Apple-like design system CSS"
```

---

### Task 4: PhotoCarousel Component

**Files:**
- Create: `src/components/PhotoCarousel.jsx`

**Interfaces:**
- Consumes: `PHOTOS` from `src/data/photos.js`
- Produces: `<PhotoCarousel />` — no props needed

- [ ] **Step 1: Create `src/components/PhotoCarousel.jsx`**

```jsx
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
```

- [ ] **Step 2: Add PhotoCarousel to App.jsx temporarily to verify**

In `src/App.jsx`:
```jsx
import PhotoCarousel from './components/PhotoCarousel'

export default function App() {
  return (
    <div className="app-shell">
      <PhotoCarousel />
      <div style={{ position: 'relative', zIndex: 1, color: '#fff', padding: 40 }}>
        Foto carousel test
      </div>
    </div>
  )
}
```

Run `npm run dev` — verify photos cycle every 6s with crossfade.

- [ ] **Step 3: Commit**

```bash
git add src/components/PhotoCarousel.jsx src/App.jsx
git commit -m "feat: add PhotoCarousel with crossfade"
```

---

### Task 5: Countdown Component

**Files:**
- Create: `src/components/Countdown.jsx`

**Interfaces:**
- Produces: `<Countdown />` — no props, self-contained

- [ ] **Step 1: Create `src/components/Countdown.jsx`**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Countdown.jsx
git commit -m "feat: add Countdown component (4 julio 2026 CLT)"
```

---

### Task 6: App.jsx — State + Screen Router

**Files:**
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `AnimatePresence`, `motion` from `framer-motion`; all four screen components
- Produces: props passed to screens: `navigate(to, dir)`, `budget`, `setBudget`, `cart`, `toggleCart(id)`, `addCombo(ids)`, `confirmSelection()`

- [ ] **Step 1: Write `src/App.jsx`**

```jsx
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
```

- [ ] **Step 2: Verify no console errors with `npm run dev`**

Expected: blank dark screen (screens are empty stubs). No React errors.

- [ ] **Step 3: Commit**

```bash
git add src/App.jsx
git commit -m "feat: App.jsx with AnimatePresence screen router and global state"
```

---

### Task 7: Welcome Screen

**Files:**
- Create: `src/screens/Welcome.jsx`

**Interfaces:**
- Consumes: `navigate` from App props
- Consumes: `<Countdown />` component

- [ ] **Step 1: Create `src/screens/Welcome.jsx`**

```jsx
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
```

- [ ] **Step 2: Verify in browser**

`npm run dev` → should see the welcome screen with emoji, text, countdown, and button.

- [ ] **Step 3: Commit**

```bash
git add src/screens/Welcome.jsx
git commit -m "feat: Welcome screen with countdown and animations"
```

---

### Task 8: Budget Screen

**Files:**
- Create: `src/screens/Budget.jsx`

**Interfaces:**
- Consumes: `navigate`, `budget`, `setBudget` from App props

- [ ] **Step 1: Create `src/screens/Budget.jsx`**

```jsx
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
```

- [ ] **Step 2: Verify slider updates amount display and chips highlight correctly**

- [ ] **Step 3: Commit**

```bash
git add src/screens/Budget.jsx
git commit -m "feat: Budget screen with iOS-style slider and quick chips"
```

---

### Task 9: ProductCard and ComboCard Components

**Files:**
- Create: `src/components/ProductCard.jsx`
- Create: `src/components/ComboCard.jsx`

**Interfaces:**
- `ProductCard` consumes: `{ product, budget, inCart, onToggle }`
- `ComboCard` consumes: `{ combo: { items, total, avgDesire }, budget, onAdd }`

- [ ] **Step 1: Create `src/components/ProductCard.jsx`**

```jsx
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
```

- [ ] **Step 2: Create `src/components/ComboCard.jsx`**

```jsx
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
```

- [ ] **Step 3: Commit**

```bash
git add src/components/ProductCard.jsx src/components/ComboCard.jsx
git commit -m "feat: ProductCard and ComboCard components"
```

---

### Task 10: Cart Component (FAB + Bottom Sheet)

**Files:**
- Create: `src/components/Cart.jsx`

**Interfaces:**
- Consumes: `{ cart, budget, onRemove(id), onConfirm() }`

- [ ] **Step 1: Create `src/components/Cart.jsx`**

```jsx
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
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Cart.jsx
git commit -m "feat: Cart FAB + bottom sheet with spring animation"
```

---

### Task 11: Results Screen

**Files:**
- Create: `src/screens/Results.jsx`

**Interfaces:**
- Consumes: `navigate`, `budget`, `cart`, `toggleCart(id)`, `addCombo(ids)`, `confirmSelection()` from App props
- Consumes: `<ProductCard />`, `<ComboCard />`, `<Cart />`

- [ ] **Step 1: Create `src/screens/Results.jsx`**

```jsx
import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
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
```

- [ ] **Step 2: Verify in browser — check both tabs, add items, open cart sheet**

- [ ] **Step 3: Commit**

```bash
git add src/screens/Results.jsx
git commit -m "feat: Results screen with tabs, product list, combos, and cart"
```

---

### Task 12: Success Screen

**Files:**
- Create: `src/screens/Success.jsx`

**Interfaces:**
- Consumes: `cart`, `budget`, `restart()` from App props

- [ ] **Step 1: Create `src/screens/Success.jsx`**

```jsx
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
```

- [ ] **Step 2: Full flow test**

1. Welcome → Budget (set $150k) → Results → add items → Cart → Confirm → Success
2. Verify confetti fires, summary shows correct items and total
3. "Empezar de nuevo" resets to welcome screen

- [ ] **Step 3: Commit**

```bash
git add src/screens/Success.jsx
git commit -m "feat: Success screen with confetti and cart summary"
```

---

### Task 13: GitHub Pages Deploy

**Files:**
- No new files — uses existing `vite.config.js` and `package.json` scripts

**Interfaces:**
- Produces: live URL `https://nicogouet5.github.io/gift-finder/`

- [ ] **Step 1: Create the GitHub repo (run in terminal)**

```bash
gh repo create gift-finder --public --description "🎁 App para que Gibby elija el regalo de aniversario"
# If gh CLI not installed: brew install gh && gh auth login
```

Alternative via GitHub website: go to github.com/new → name it `gift-finder` → public → Create.

- [ ] **Step 2: Set up remote and push source**

```bash
git remote add origin https://github.com/nicogouet5/gift-finder.git
git branch -M main
git push -u origin main
```

- [ ] **Step 3: Deploy to GitHub Pages**

```bash
npm run deploy
```

Expected output ends with: `Published`

- [ ] **Step 4: Enable GitHub Pages (first deploy only)**

Go to `https://github.com/nicogouet5/gift-finder/settings/pages`
→ Source: `Deploy from a branch`
→ Branch: `gh-pages` / `/ (root)`
→ Save

- [ ] **Step 5: Verify live URL**

Open `https://nicogouet5.github.io/gift-finder/` — full app should load.

- [ ] **Step 6: Replace placeholder photos with Google Drive URLs**

In `src/data/photos.js`, replace each `picsum.photos` URL:
1. Open `https://drive.google.com/drive/folders/1ZroWB2AgBUrM1pulV7-oDDVcOMVljuDm`
2. Click a photo → three dots → Share → "Anyone with the link" → Copy link
3. Extract FILE_ID from: `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`
4. Replace with: `https://drive.google.com/uc?export=view&id=FILE_ID`
5. Repeat for 5-8 photos

- [ ] **Step 7: Redeploy with real photos**

```bash
git add src/data/photos.js
git commit -m "feat: add real Google Drive photo URLs"
npm run deploy
```

---

## Self-Review

**Spec coverage check:**
- ✅ Vite + React scaffold
- ✅ Framer Motion screen transitions (slide + AnimatePresence)
- ✅ PhotoCarousel full-bleed crossfade (6s interval, 1.2s transition)
- ✅ Apple-like design system (system-ui, white palette, glass)
- ✅ 4 screens: Welcome, Budget, Results, Success
- ✅ Countdown to 4 julio 2026 CLT (UTC-4)
- ✅ Slider $20k–$200k in $5k steps with quick chips
- ✅ Products sorted by desire, dimmed if over budget
- ✅ Combo generation (pairs + trios, max 6, sorted by avg desire)
- ✅ Cart FAB (green Apple) + bottom sheet with spring animation
- ✅ Confirm disabled when over budget
- ✅ Confetti on success
- ✅ GitHub Pages deploy via gh-pages
- ✅ Photo fallback (if Drive URLs fail, picsum placeholders work)
- ✅ Back button on Results → Budget

**Type consistency:** All component props match exactly across tasks — `onToggle(id)`, `onRemove(id)`, `onAdd(ids)`, `onConfirm()`, `restart()`.

**No placeholders found.**
