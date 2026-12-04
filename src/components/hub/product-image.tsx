import { useEffect, useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { PRODUCT_IMAGE_BUCKET, productImagePath } from '@/lib/hub/product-images';

export function ProductImage({ value, name, className }: { value: string | null; name: string; className?: string }) {
  const [source, setSource] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    setSource(null); setFailed(false);
    const path = productImagePath(value);
    if (!path) { setSource(value); return; }
    const refresh = () => {
      void supabase.storage.from(PRODUCT_IMAGE_BUCKET).createSignedUrl(path, 3600).then(({ data, error }) => {
        if (active) { setSource(data?.signedUrl ?? null); setFailed(Boolean(error)); }
      });
    };
    refresh();
    const timer = window.setInterval(refresh, 50 * 60 * 1000);
    return () => { active = false; window.clearInterval(timer); };
  }, [value]);
  return source && !failed ? <img src={source} alt={name} loading="lazy" className={className} onError={() => setFailed(true)} /> : <div className="flex h-48 w-full items-center justify-center gap-2 bg-secondary text-sm text-steel"><ImageIcon className="size-5" />{failed ? 'Foto indisponível' : value ? 'Carregando foto…' : 'Sem foto'}</div>;
}