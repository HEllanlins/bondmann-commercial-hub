import { describe, expect, it } from 'vitest';
import { productImagePath, publishedProductImagePath, validateProductImage } from './product-images';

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
  it('autoriza somente a foto exata de um produto publicado', () => {
    const reference = 'storage:product-images/equipe/foto.png';
    expect(publishedProductImagePath({ is_published: true, image_url: reference }, reference)).toBe('equipe/foto.png');
    expect(publishedProductImagePath({ is_published: true, image_url: reference }, 'storage:product-images/outra/foto.png')).toBeNull();
  });
  it('não entrega fotos não publicadas ou sem produto', () => {
    const reference = 'storage:product-images/equipe/privada.png';
    expect(publishedProductImagePath({ is_published: false, image_url: reference }, reference)).toBeNull();
    expect(publishedProductImagePath(null, reference)).toBeNull();
  });
  it('bloqueia caminhos que tentam sair da pasta de fotos', () => {
    const reference = 'storage:product-images/../privada.png';
    expect(publishedProductImagePath({ is_published: true, image_url: reference }, reference)).toBeNull();
  });
});