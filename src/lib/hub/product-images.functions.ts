import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { PRODUCT_IMAGE_BUCKET, PRODUCT_IMAGE_PREFIX, publishedProductImagePath } from './product-images';

// Public catalog access grants a short-lived link to one verified published
// product photo, never access to the bucket or a caller-supplied arbitrary file.
export const getPublishedProductImage = createServerFn({ method: 'POST' })
  .inputValidator((input: { reference: string }) => {
    if (typeof input?.reference !== 'string' || !input.reference.startsWith(PRODUCT_IMAGE_PREFIX) || input.reference.length > 550) throw new Error('Foto inválida.');
    return { reference: input.reference };
  })
  .handler(async ({ data }): Promise<{ signedPath: string | null }> => {
    const url = process.env['SUPABASE_URL'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'] ?? process.env['SUPABASE_ANON_KEY'];
    if (!url || !key) return { signedPath: null };
    const publicClient = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
    const product = await publicClient.from('products').select('image_url,is_published').eq('is_published', true).eq('image_url', data.reference).limit(1).maybeSingle();
    if (product.error) return { signedPath: null };
    const path = publishedProductImagePath(product.data, data.reference);
    if (!path) return { signedPath: null };
    // The public read above is the authorization boundary for this signing
    // operation. Admin access is used only to sign that already-approved file.
    const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
    const signed = await supabaseAdmin.storage.from(PRODUCT_IMAGE_BUCKET).createSignedUrl(path, 300);
    if (signed.error || !signed.data) return { signedPath: null };
    const signedUrl = new URL(signed.data.signedUrl);
    return { signedPath: signedUrl.pathname + signedUrl.search };
  });