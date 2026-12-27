import type { AdminGift, Category, PaymentMethod, WishlistSettings } from '../wishlist/model'

/**
 * Contenido para revisar el diseño con `npm run dev`. No entra en la versión publicada.
 * Los regalos son los reales de Andrés y pasan a la base de datos en la Etapa 4.
 * Los corchetes marcan lo que falta. Precios consultados el 26 de diciembre de 2026.
 */
export const previewSettings: WishlistSettings = {
  title: '¡Es mi cumpleaños!',
  intro: 'Me voy para Medellín el 15 de enero.',
  message: 'Cumplo yo, escoges tú.',
}

export const previewCategories: Category[] = [
  { id: 'tech', name: 'Tecnología', intro: '', hasOwnSection: false },
  { id: 'accessories', name: 'Accesorios', intro: '', hasOwnSection: false },
  { id: 'training', name: 'Entrenamiento', intro: '', hasOwnSection: false },
  { id: 'sportswear', name: 'Ropa deportiva', intro: '', hasOwnSection: false },
  { id: 'home', name: 'Mi nuevo capítulo', intro: 'Me voy a vivir solo. Esto me ayuda a empezar.', hasOwnSection: true },
]

const gift = (id: string, name: string, over: Partial<AdminGift>): AdminGift => ({
  id, name, description: '', approxPrice: null, specs: [], purchaseOptions: [], categoryId: 'sportswear',
  priority: 'medium', photos: [], savings: null, isPublished: true, status: 'available', reservation: null, ...over,
})

const brands = { label: 'Marcas', value: 'Leonisa, Adidas, Nike, Greenfit o Shein' }

export const previewGifts: AdminGift[] = [
  gift('watch', 'Apple Watch SE 3', {
    description: 'Lo consigo por US$ 270 y ya empecé a ahorrar. Cualquier aporte me acerca.',
    savings: { goal: 914000, saved: 500000 }, categoryId: 'tech', priority: 'high',
    specs: [{ label: 'Tamaño', value: '44 mm' }, { label: 'Conexión', value: 'GPS + Cellular' }],
    photos: [{ url: 'https://mac-center.com/cdn/shop/files/IMG-18077685_m_jpeg_1_d36c813d-9c79-44f8-9c77-8d0b30ca9028.jpg?v=1757465919', alt: 'Apple Watch SE 3 color medianoche' }],
  }),
  gift('macbook', 'MacBook Air', {
    description: 'Me sirve con chip M4 o M5. El precio y el enlace son del M5 de 13 pulgadas con 512 GB.',
    approxPrice: 6199000, categoryId: 'tech', priority: 'high',
    specs: [{ label: 'Chip', value: 'M4 o M5' }],
    purchaseOptions: [{ label: 'Ver en la tienda', url: 'https://co.tiendasishop.com/products/macbook-air-de-13-pulgadas-mdhe4e-a', price: null }],
    photos: [{ url: 'https://co.tiendasishop.com/cdn/shop/files/IMG-19266113_m_jpeg_1_6a741c30-0d41-46f2-8f1e-3ddaa86c5ef8.jpg?v=1772750902', alt: 'MacBook Air de 13 pulgadas' }],
  }),
  gift('casio', 'Reloj Casio MTP-VT03L-1B', {
    description: 'Análogo, con correa de cuero negro.',
    approxPrice: 239900, categoryId: 'accessories',
    specs: [{ label: 'Color', value: 'Negro' }, { label: 'Correa', value: 'Cuero' }],
    purchaseOptions: [{ label: 'Ver en la tienda', url: 'https://www.falabella.com.co/falabella-co/product/161367518/reloj-casio-para-hombre-mtp-vt03l-1b-analogo-en-cuero-negro/161367519', price: null }],
    photos: [{ url: 'https://media.falabella.com/falabellaCO/161367519_01/w=1200,h=1200,fit=pad', alt: 'Reloj Casio negro con correa de cuero' }],
  }),
  gift('cap', 'Gorra Adidas CLIMACOOL Sport Trucker', {
    approxPrice: 149950, categoryId: 'accessories',
    specs: [{ label: 'Color', value: 'Negro' }, { label: 'Referencia', value: 'JE3926' }],
    purchaseOptions: [{ label: 'Ver en la tienda', url: 'https://www.adidas.co/gorra-climacool-sport-trucker/JE3926.html', price: null }],
    photos: [{ url: 'https://assets.adidas.com/images/c_crop,g_north,w_0.42,h_0.42/w_1000,f_auto,q_auto,e_brightness:10/caa3f99fb170492db9bf6878ea4fdd51_9366/Gorra_CLIMACOOL_Sport_Trucker_Negro_JE3926_27_model.jpg', alt: 'Gorra Adidas negra' }],
  }),
  gift('airfryer', 'Airfryer IMUSA Max 5 L digital', {
    approxPrice: 279900, categoryId: 'home',
    specs: [{ label: 'Capacidad', value: '5 litros' }, { label: 'Color', value: 'Negro' }],
    purchaseOptions: [{ label: 'Ver en la tienda', url: 'https://www.imusa.com.co/freidora-aire-imusa-max-5-l-digital/p', price: null }],
    photos: [{ url: 'https://groupesebcol.vteximg.com.br/arquivos/ids/169863/5861035468-1.jpg?v=638780416482400000', alt: 'Airfryer IMUSA negra' }],
  }),
  gift('mat', 'Mat de yoga o pilates', {
    description: 'En Mercado Libre suele haber promociones. Si no, en Amazon.',
    approxPrice: 64900, categoryId: 'training', photos: [{ url: 'https://media.falabella.com/sodimacCO/501004/w=1200,h=1200,fit=pad', alt: 'Mat negro enrollado' }],
    purchaseOptions: [{ label: 'Ver en la tienda', url: 'https://listado.mercadolibre.com.co/tapete-para-yoga-y-pilates', price: null }],
  }),
  gift('shoes', 'Tenis para entrenar en el gym', { purchaseOptions: [{"label": "Nike MC Trainer 3, Falabella", "url": "https://www.falabella.com.co/falabella-co/product/73028643/Tenis-Nike-para-Hombre-Training-MC-Trainer-3/73028644", "price": 327990}, {"label": "Adidas Dropset Control, los de la foto, Falabella", "url": "https://www.falabella.com.co/falabella-co/shop/tenis-adidas-dropset-4", "price": 359990}, {"label": "Nike Legend Essential 2, Falabella", "url": "https://www.falabella.com.co/falabella-co/product/117329463/TENIS-NIKE-LEGEND-ESSENTIAL-2-VERDE-HOMBRE/117329479", "price": 393990}, {"label": "Nike Free Metcon 6, Falabella", "url": "https://www.falabella.com.co/falabella-co/product/145436210/tenis-nike-free-metcon-6-hombre-naranja", "price": 654990}], photos: [{ url: 'https://media.falabella.com/falabellaCO/73651994_1/w=1200,h=1200,fit=pad', alt: 'Tenis Adidas negros' }], specs: [{ label: 'Talla', value: '40-41' }, { label: 'Marcas', value: 'Adidas o Nike' }] }),
  gift('tops', 'Tops deportivos', { photos: [{ url: 'https://assets.adidas.com/images/c_crop,g_center,w_0.64,h_0.64/w_1000,f_auto,q_auto,e_brightness:10/033931cd7c494639b57497ee0ab6a4f2_9366/CAMISETA_SIN_MANGAS_WORKOUT_ESSENTIALS_FEELREADY_Negro_KA3523_000_plp_model.jpg', alt: 'Camiseta Adidas negra' }], specs: [{ label: 'Talla', value: 'S' }, brands] }),
  gift('bottoms', 'Pantalonetas deportivas', { photos: [{ url: 'https://assets.adidas.com/images/c_crop,g_north,w_0.6,h_0.6/w_1000,f_auto,q_auto,e_brightness:10/6e35ea71a8ea4c6ea7f77b730eb54bd5_9366/Licras_cortas_TECHFIT_Compression_Training_Negro_IN5591_000_plp_model.jpg', alt: 'Licra corta Adidas negra' }], specs: [{ label: 'Talla', value: 'S o M' }, brands] }),
  gift('socks', 'Medias deportivas', { photos: [{ url: 'https://assets.adidas.com/images/w_1000,f_auto,q_auto,e_brightness:10/53288741bb4d48ae9dc419b05d131ecd_9366/Medias_Tobilleras_Performance_CLIMACOOL_Acolchadas_3_Pares_Negro_JC6446_00_plp_standard.jpg', alt: 'Medias Adidas negras' }], priority: 'low', specs: [{ label: 'Talla de calzado', value: '40-41' }, brands] }),
]

export const previewPaymentMethods: PaymentMethod[] = [{
  id: 'p1', provider: '[Banco]', accountType: '[Tipo de cuenta]', accountNumber: '[Número de cuenta]',
  holderName: '[Nombre del titular]', qrUrl: null, isVisible: true,
}]
