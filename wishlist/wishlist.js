// ==================== WISH LIST ====================
// Array listo para copiar/pegar en el prompt o directamente en el HTML.
// 
// INSTRUCCIONES:
// 1. Reemplaza los links con los links EXACTOS de la página de compra
// 2. Agrega URLs de imágenes si quieres (o deja vacío para emoji fallback)
// 3. Ajusta precios si encontraste mejores ofertas
// 4. Completa la talla y color del sweater Dockers
//
// CATEGORÍAS DISPONIBLES (con emoji automático):
// "Tecnología" → 🎧  |  "Ropa" → 👕  |  "Fragancias" → 🧴
// "Accesorios" → 💼  |  "Experiencias" → 🍽️  |  "Libros" → 📖
// "Digital" → 📱  |  "Gaming" → 🎮  |  "Deporte" → ⚽  |  "Hogar" → 🏠

const WISH_LIST = [
  {
    id: 1,
    name: "Apple AirPods 4",
    price: 149990,
    category: "Tecnología",
    desire: 5,
    note: "Modelo estándar (sin ANC). No incluye cable USB-C.",
    image: "",
    link: "https://www.falabella.com/falabella-cl/search?Ntt=airpods+4"
  },
  {
    id: 2,
    name: "JPG Le Beau Paradise Garden 75ml",
    price: 109990,
    category: "Fragancias",
    desire: 4,
    note: "Eau de Toilette, 75ml. Fragancia tropical fresca 🌴",
    image: "",
    link: "https://www.falabella.com/falabella-cl/search?Ntt=jean+paul+gaultier+paradise+garden"
  },
  {
    id: 3,
    name: "Cable Beats USB-C a Lightning",
    price: 44990,
    category: "Tecnología",
    desire: 3,
    note: "Cable trenzado original Beats, 1 metro",
    image: "",
    link: "https://www.lider.cl/search?q=cable+beats+usb-c+lightning"
  },
  {
    id: 4,
    name: "Azzaro The Most Wanted Parfum 100ml",
    price: 72990,
    category: "Fragancias",
    desire: 4,
    note: "Versión PARFUM (no EDP Intense), 100ml",
    image: "",
    link: "https://www.lodoro.cl"
  },
  {
    id: 5,
    name: "Neceser Bubba Originals Black",
    price: 19990,
    category: "Accesorios",
    desire: 3,
    note: "Modelo Originals, color negro. Cierre a prueba de agua.",
    image: "",
    link: "https://www.bubbabags.cl/collections/neceseres-y-estuches"
  },
  {
    id: 6,
    name: "Funda Notebook Bubba Black 15\"",
    price: 26990,
    category: "Accesorios",
    desire: 3,
    note: "Modelo Originals Matte, 15 pulgadas. Incluye correa.",
    image: "",
    link: "https://www.bubbabags.cl/collections/fundas-notebook"
  },
  {
    id: 7,
    name: "Sweater 1/4 Zip Dockers",
    price: 34990,
    category: "Ropa",
    desire: 4,
    note: "Talla ___, color ___ (ver opciones en link)",
    image: "",
    link: "https://www.dockers.cl/collections/sweaters"
  },
  {
    id: 8,
    name: "Adidas Galaxy 7 Running",
    price: 44990,
    category: "Deporte",
    desire: 3,
    note: "Modelo ID8757, talla US 10.5",
    image: "",
    link: "https://www.adidas.cl/zapatillas-de-running-galaxy-7/ID8757.html?forceSelSize=US+10.5"
  }
];
