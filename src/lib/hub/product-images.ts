export const PRODUCT_IMAGE_BUCKET = 'product-images';
export const PRODUCT_IMAGE_PREFIX = `storage:${PRODUCT_IMAGE_BUCKET}/`;
export const PRODUCT_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const PRODUCT_IMAGE_MAX_BYTES = 5 * 1024 * 1024;

export function productImagePath(value: string | null): string | null {
  return value?.startsWith(PRODUCT_IMAGE_PREFIX) ? value.slice(PRODUCT_IMAGE_PREFIX.length) || null : null;
}

export function validateProductImage(file: { type: string; size: number }): string | null {
  if (!PRODUCT_IMAGE_TYPES.includes(file.type)) return 'Escolha uma foto JPG, PNG ou WebP.';
  if (!file.size || file.size > PRODUCT_IMAGE_MAX_BYTES) return 'A foto deve ter até 5 MB e não pode estar vazia.';
  return null;
}