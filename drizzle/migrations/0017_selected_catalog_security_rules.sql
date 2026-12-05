ALTER POLICY applications_public_read ON public.applications TO anon, authenticated USING (
  EXISTS (SELECT 1 FROM public.product_applications pa JOIN public.products p ON p.id = pa.product_id WHERE pa.application_id = applications.id AND p.is_published)
);
ALTER POLICY plan_features_read ON public.platform_plan_features TO anon, authenticated USING (
  plan_id IN (SELECT id FROM public.platform_plans WHERE active AND offer_active)
  OR ((SELECT auth.uid()) IS NOT NULL AND plan_id = (SELECT (public.current_subscription()).plan_id))
);
ALTER POLICY features_read ON public.platform_features TO anon, authenticated USING (
  id IN (SELECT feature_id FROM public.platform_plan_features)
);
DROP POLICY product_images_published_read ON storage.objects;