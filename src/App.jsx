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
