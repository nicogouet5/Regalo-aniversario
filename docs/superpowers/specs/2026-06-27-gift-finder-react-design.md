# Gift Finder React — Design Spec
**Date:** 2026-06-27  
**Author:** Nicolas (via brainstorming session)  
**Status:** Approved

---

## Contexto

App mobile-first para que Gibby elija el regalo de aniversario de Nico (4 de julio 2026). Existe una versión vanilla HTML/JS funcional (`regalo-gibby.html`) con los 4 flujos ya implementados. Este spec describe la migración a Vite + React con rediseño visual completo.

---

## Objetivo

Migrar la app a React para mejorar la calidad del UI con:
- Diseño minimalista Apple-like (reemplaza dark neon actual)
- Carrusel de fotos de la pareja como fondo full-bleed continuo
- Transiciones entre pantallas tipo app nativa (Framer Motion)
- Deployable a GitHub Pages con un solo comando

---

## Stack

| Tecnología | Rol |
|---|---|
| Vite + React (JS) | Bundler + UI framework |
| Framer Motion | Transiciones de pantalla, animaciones de cards |
| gh-pages (npm) | Deploy a GitHub Pages |
| Google Drive (URLs) | Fuente de fotos de la pareja |

Sin TypeScript, sin Redux, sin Router — estado local en `App.jsx`.

---

## Estructura de archivos

```
gift-finder/
├── public/
│   └── favicon.ico
├── src/
│   ├── App.jsx                  — estado global (screen, budget, cart) + render de pantallas
│   ├── index.css                — reset, variables CSS, estilos globales
│   ├── data/
│   │   ├── wishlist.js          — array WISH_LIST (editable por el usuario)
│   │   └── photos.js            — array PHOTOS con URLs de Google Drive
│   ├── screens/
│   │   ├── Welcome.jsx          — pantalla 1
│   │   ├── Budget.jsx           — pantalla 2
│   │   ├── Results.jsx          — pantalla 3 (tabs + carrito)
│   │   └── Success.jsx          — pantalla 4
│   └── components/
│       ├── PhotoCarousel.jsx    — fondo full-bleed con crossfade
│       ├── ProductCard.jsx      — tarjeta de producto individual
│       ├── ComboCard.jsx        — tarjeta de combo 2-3 productos
│       ├── Cart.jsx             — FAB flotante + bottom sheet modal
│       └── Countdown.jsx        — cuenta regresiva en tiempo real
├── vite.config.js               — base: '/gift-finder/' para GitHub Pages
└── package.json
```

---

## Sistema visual

### Paleta
| Token | Valor | Uso |
|---|---|---|
| `--overlay` | `rgba(0,0,0,0.45)` | Capa sobre foto de fondo |
| `--glass` | `rgba(255,255,255,0.10)` | Fondo de tarjetas y panels |
| `--glass-border` | `rgba(255,255,255,0.18)` | Bordes de glassmorphism |
| `--text-primary` | `#FFFFFF` | Títulos y texto principal |
| `--text-secondary` | `rgba(255,255,255,0.60)` | Subtítulos y notas |
| `--accent` | `#FFFFFF` | Botones CTA primarios |
| `--success` | `#30D158` | Verde Apple — carrito con items |
| `--danger` | `#FF453A` | Rojo Apple — presupuesto excedido |

### Tipografía
- Títulos: `system-ui` (SF Pro en iOS/macOS, sans-serif en Android)
- Cuerpo: `system-ui` — sin Google Fonts, carga más rápida y se ve nativo en iPhone
- Escala: 72px (monto presupuesto), 32px (h1), 17px (body), 13px (labels)

### Blur/Glass
- `backdrop-filter: blur(24px)` en tarjetas de productos y panels de presupuesto
- `backdrop-filter: blur(8px)` extra sobre el overlay en pantalla Results para no distraer

---

## Componentes

### `PhotoCarousel`
- Renderiza un `<div>` fixed detrás de todo (z-index: 0)
- Carga el array `PHOTOS` de `data/photos.js`
- Crossfade entre fotos cada **6 segundos** con duración de transición **1.2s**
- Implementado con dos `<img>` superpuestos y opacity animation
- Si una URL de Google Drive falla, se salta silenciosamente a la siguiente
- **Formato de URL requerido:** `https://drive.google.com/uc?export=view&id=FILE_ID`

### `App.jsx` — Estado global
```js
const [screen, setScreen] = useState('welcome')  // 'welcome' | 'budget' | 'results' | 'success'
const [budget, setBudget] = useState(100000)
const [cart, setCart] = useState([])
const [direction, setDirection] = useState(1)    // 1 = forward, -1 = backward (para animación)
```
Funciones: `navigate(to)`, `toggleCart(id)`, `addCombo(ids)`, `confirmSelection()`

### Transiciones de pantalla (Framer Motion)
```
Entrar: x: direction * 100% → 0, opacity: 0 → 1, duration: 0.4s
Salir:  x: 0 → direction * -100%, opacity: 1 → 0, duration: 0.3s
```
`AnimatePresence` en `App.jsx` envuelve todas las pantallas.

### `Countdown`
- Target: 4 julio 2026 00:00 hora Chile (UTC-4) = UTC 04:00
- `setInterval` cada 1s, cleanup en `useEffect` return
- Muestra días, horas, minutos, segundos en 4 bloques glassmorphism

### `ProductCard`
Props: `product`, `budget`, `inCart`, `onToggle`
- Dimmed si `product.price > budget`
- Corazones: ❤️ llenos hasta `desire`, vacíos el resto
- "Ver producto" abre `product.link` en `target="_blank"`
- Botón "Agregar/Quitar" cambia estilo según `inCart`

### `ComboCard`
- Recibe `{ items, total }` ya calculado por `Results.jsx`
- Muestra sobra en verde Apple
- Botón "Elegir combo" llama `addCombo(ids)` y abre el carrito

### `Cart` (FAB + Bottom Sheet)
- FAB visible solo cuando `cart.length > 0`, animado con `AnimatePresence`
- Bottom sheet: `motion.div` con `y: "100%" → 0`, spring damping 30
- Overlay oscuro detrás con `onClick` para cerrar
- Botón confirmar deshabilitado si `totalCart > budget`

---

## Pantallas

### Welcome
- `PhotoCarousel` de fondo
- Overlay `rgba(0,0,0,0.45)`
- Centro: emoji animado (bounceIn), h1 serif, mensaje troll-cariñoso, `<Countdown />`
- Bottom: botón CTA blanco sólido, ancho completo

### Budget
- Foto sigue de fondo (misma instancia de `PhotoCarousel`)
- Panel glassmorphism central
- Monto en 72px bold
- Slider estilo iOS: track blanco 6px height, thumb blanco 28px con sombra
- `--pct` CSS variable actualizada en cada `onChange` para el fill del track
- Chips de montos: pills `rgba(255,255,255,0.12)` con borde, activo = `rgba(255,255,255,0.30)`
- Botón "← Cambiar presupuesto" en pantalla Results navega de vuelta aquí

### Results
- Overlay con blur adicional sobre las fotos (`backdrop-filter: blur(8px)` en el overlay)
- Header sticky: presupuesto | disponible (rojo si negativo)
- Tabs: texto + underline blanca animated (Framer Motion `layoutId`)
- Lista con stagger: cada card entra con `delay: index * 0.05s`
- Lógica de combos: igual a versión vanilla (pares + tríos, máx 6, ordenados por desire avg)

### Success
- Foto sin blur adicional — la más emotiva
- Confetti (canvas manual o librería `canvas-confetti`)
- Panel glassmorphism con resumen de productos seleccionados + total
- Botón "Volver a empezar" → `navigate('welcome')` + reset de estado

---

## Datos editables

### `src/data/wishlist.js`
```js
export const WISH_LIST = [ /* igual a versión vanilla */ ]
export const CATEGORY_EMOJI = { "Tecnología": "🎧", ... }
```

### `src/data/photos.js`
```js
export const PHOTOS = [
  "https://drive.google.com/uc?export=view&id=FILE_ID_1",
  "https://drive.google.com/uc?export=view&id=FILE_ID_2",
  // ...
]
```
**Folder de fotos:** `Fotos app Gibby` — 36 imágenes (JPG, HEIC, PNG, WEBP) en `https://drive.google.com/drive/folders/1ZroWB2AgBUrM1pulV7-oDDVcOMVljuDm`

**Para obtener FILE_IDs:** Abrir el folder, click derecho en cada foto → "Compartir" → copiar link. El ID es la parte entre `/d/` y `/view` en la URL. Se añaden al array `PHOTOS` en el formato de arriba.

**Fallback:** Si una URL de Google Drive falla (CORS, privacidad), el carrusel salta a la siguiente foto silenciosamente. Se incluye al menos un gradient de fallback para cuando no haya fotos disponibles.

---

## Deploy

### vite.config.js
```js
export default { base: '/gift-finder/' }
```

### package.json scripts
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

### URL final
`https://nicogouet5.github.io/gift-finder/`

### Crear repo (una vez)
```bash
gh repo create nicogouet5/gift-finder --public --description "🎁 App para que Gibby elija el regalo de aniversario"
```

---

## Fuera de scope
- Backend / persistencia — la elección de Gibby no se guarda en ningún servidor
- PWA / offline — no necesario para el caso de uso
- Testing — app personal de un solo uso
- Autenticación — no requerida
