import { normalizeSearchText } from './searchText';

// Nombres públicos que difieren del guardado en Firestore. Se puede quitar cada entrada
// cuando el producto se renombre en el panel.
const NOMBRES_PUBLICOS = {
  'sal mundial': 'Sal Futbolera',
  provenzal: 'Provenzal',
};

// Productos cuya foto guardada muestra otra cosa (canela en rama, pimienta en grano).
const IMAGENES_PUBLICAS = {
  'canela molida': '/img/3canelaenpolvo.webp',
  'pimenton ahumado': '/img/16pimentonn.png',
};

export const getPublicProductName = (name) => {
  const original = String(name ?? '').trim();
  return NOMBRES_PUBLICOS[normalizeSearchText(original)] ?? original;
};

export const getPublicProductImage = (name, image) =>
  IMAGENES_PUBLICAS[normalizeSearchText(name)] ?? (image || '');
