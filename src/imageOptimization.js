export const getWebpImageSrc = (src) => {
  if (typeof src !== 'string' || !/^\/?img\//i.test(src)) return null;

  const imagePath = src.split(/[?#]/, 1)[0];
  if (!/\.(?:png|jpe?g)$/i.test(imagePath)) return null;

  return src.replace(/\.(?:png|jpe?g)(?=[?#]|$)/i, '.webp');
};

// Las especias seleccionadas usan fotos rectangulares con fondo (img/12perejill.png);
// el resto son envases recortados.
export const hasPhotoBackground = (product) => /^\/?img\/\d+[a-z]+\.\w+$/i.test(product?.img ?? '');
