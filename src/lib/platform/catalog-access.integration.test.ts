import { beforeAll, afterAll, describe, expect, it } from 'vitest';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';

// Run only against a test-capable environment. All created rows are marked
// DEMO and removed; existing catalog entries are never changed.
const configured = Boolean(process.env['SUPABASE_URL'] && process.env['SUPABASE_SERVICE_ROLE_KEY'] && (process.env['SUPABASE_PUBLISHABLE_KEY'] || process.env['SUPABASE_ANON_KEY']));
describe.skipIf(!configured)('Acesso público restrito ao catálogo publicado', () => {
  let admin: SupabaseClient<Database>;
  let viewer: SupabaseClient<Database>;
  const suffix = crypto.randomUUID();
  const publishedApp = crypto.randomUUID();
  const privateApp = crypto.randomUUID();
  const product = crypto.randomUUID();
  const publicPlan = `demo-security-public-${suffix}`;
  const privatePlan = `demo-security-private-${suffix}`;
  const publicFeature = `demo-security-feature-public-${suffix}`;
  const privateFeature = `demo-security-feature-private-${suffix}`;

  function client(key: string, url: string) {
    return createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
        headers.set('apikey', key);
        return fetch(input, { ...init, headers });
      } },
    });
  }
  async function check(result: PromiseLike<{ error: unknown }>) {
    if ((await result).error) throw new Error('Não foi possível preparar ou limpar os registros DEMO de segurança.');
  }
  beforeAll(async () => {
    const url = process.env['SUPABASE_URL'];
    const secret = process.env['SUPABASE_SERVICE_ROLE_KEY'];
    const key = process.env['SUPABASE_PUBLISHABLE_KEY'] ?? process.env['SUPABASE_ANON_KEY'];
    if (!url || !secret || !key) throw new Error('Ambiente de testes indisponível.');
    admin = client(secret, url); viewer = client(key, url);
    await check(admin.from('applications').insert([
      { id: publishedApp, slug: `demo-public-${suffix}`, name: 'DEMO Segurança publicada' },
      { id: privateApp, slug: `demo-private-${suffix}`, name: 'DEMO Segurança interna' },
    ]));
    await check(admin.from('products').insert({ id: product, name: 'DEMO Segurança catálogo', is_published: true }));
    await check(admin.from('product_applications').insert({ product_id: product, application_id: publishedApp }));
    await check(admin.from('platform_plans').insert([
      { id: publicPlan, name: 'DEMO Segurança público', audience: 'representante', active: true, offer_active: true },
      { id: privatePlan, name: 'DEMO Segurança privado', audience: 'representante', active: false, offer_active: false },
    ]));
    await check(admin.from('platform_features').insert([
      { id: publicFeature, name: 'DEMO Segurança pública' }, { id: privateFeature, name: 'DEMO Segurança interna' },
    ]));
    await check(admin.from('platform_plan_features').insert([
      { plan_id: publicPlan, feature_id: publicFeature }, { plan_id: privatePlan, feature_id: privateFeature },
    ]));
  });
  afterAll(async () => {
    if (!admin) return;
    await check(admin.from('products').delete().eq('id', product));
    await check(admin.from('applications').delete().in('id', [publishedApp, privateApp]));
    await check(admin.from('platform_plan_features').delete().in('plan_id', [publicPlan, privatePlan]));
    await check(admin.from('platform_plans').delete().in('id', [publicPlan, privatePlan]));
    await check(admin.from('platform_features').delete().in('id', [publicFeature, privateFeature]));
  });
  it('exibe apenas aplicações vinculadas a produtos publicados', async () => {
    const result = await viewer.from('applications').select('id').in('id', [publishedApp, privateApp]);
    expect(result.error).toBeNull();
    expect(result.data).toEqual([{ id: publishedApp }]);
  });
  it('exibe apenas recursos vinculados a planos em oferta', async () => {
    const result = await viewer.from('platform_features').select('id').in('id', [publicFeature, privateFeature]);
    expect(result.error).toBeNull();
    expect(result.data).toEqual([{ id: publicFeature }]);
  });
  it('não divulga vínculos dos planos fora de oferta', async () => {
    const result = await viewer.from('platform_plan_features').select('plan_id').in('plan_id', [publicPlan, privatePlan]);
    expect(result.error).toBeNull();
    expect(result.data).toEqual([{ plan_id: publicPlan }]);
  });
});