import { useEffect, useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Field, Input } from '@/components/bond/field';
import { validateProductImage } from '@/lib/hub/product-images';
import { ProductImage } from './product-image';

export function ProductPhotoField({ initialValue }: { initialValue: string | null }) {
  const [value, setValue] = useState(initialValue ?? '');
  const [preview, setPreview] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  function remove() {
    setPreview(null); setValue('');
    if (input.current) input.current.value = '';
  }
  return <div className="space-y-3 sm:col-span-2">
    <Field label="Foto do produto" hint="JPG, PNG ou WebP · até 5 MB">
      <input ref={input} type="file" name="photo" aria-label="Foto do produto" accept="image/jpeg,image/png,image/webp" className="sr-only" onChange={e => {
        const file = e.currentTarget.files?.[0];
        if (!file) return;
        const error = validateProductImage(file);
        if (error) { toast.error(error); e.currentTarget.value = ''; return; }
        setPreview(URL.createObjectURL(file));
      }} />
      {preview || value ? <div className="flex h-48 items-center justify-center overflow-hidden rounded-md bg-secondary"><ProductImage value={preview ?? value} name="Prévia da foto do produto" className="h-full w-full object-contain" /></div> : null}
      <div className="flex flex-wrap gap-2"><Button type="button" variant="outline" onClick={() => input.current?.click()}><ImagePlus />{preview || value ? 'Trocar foto' : 'Adicionar foto'}</Button>{preview || value ? <Button type="button" variant="ghost" onClick={remove}><X /> Remover foto</Button> : null}</div>
    </Field>
    <Field label="Ou usar link de uma imagem" htmlFor="product-image-url"><Input id="product-image-url" name="image_url" value={value} onChange={e => { if (input.current) input.current.value = ''; setPreview(null); setValue(e.target.value); }} /></Field>
  </div>;
}