import { describe, expect, it } from 'vitest';
import { productImagePath, validateProductImage } from './product-images';

describe('Fotos do catálogo', () => {
  it('aceita uma foto para anexar ao produto', () => {
    expect(validateProductImage({ type: 'image/jpeg', size: 1200 })).toBeNull();
  });
  it('não aceita documentos no lugar da foto', () => {
    expect(validateProductImage({ type: 'application/pdf', size: 1200 })).not.toBeNull();
  });
  it('recupera o arquivo do produto sem armazenar um link temporário', () => {
    expect(productImagePath('storage:product-images/equipe/foto.png')).toBe('equipe/foto.png');
    expect(productImagePath('https://example.org/foto.png')).toBeNull();
  });
});