<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Auth return URLs live only in src/lib/auth/redirects.ts (VITE_SITE_URL or current origin) — one place to switch to the Vercel domain.
- Google login uses the managed broker unless VITE_AUTH_OAUTH_MODE=direct — the broker path does not exist outside Lovable hosting.
- Account experiences are separate from platform roles; representative and organization signups never grant staff/admin privileges, preventing cross-tenant access.
- Organizations, memberships, subscriptions and plan-feature entitlements are additive platform tables; existing prospect companies remain the Bondmann internal CRM dataset.
- Subscription and membership actions use authenticated database RPCs with server-enforced ownership, state and limits; menus are not the authorization boundary.
- Feature availability is effective only when a registered implementation exists; enabling an undeveloped feature must retain the coming-soon state.
- Plans and feature assignments are persisted in platform tables, while shared platform UI and query contracts live under src/lib/platform and src/components/platform.

- Product requests use the signed-in browser client with owner-scoped RLS, and appear in the client history and staff queue; this keeps request visibility separate from future payment and email integrations.
- Hub comercial modules live in src/components/hub and src/lib/hub; Maps/AI calls go through authenticated server functions so keys stay server-side and RLS scopes AI context. The Hub assistant uses only the configured free-tier Gemini key with no paid fallback, and navigation targets are allowlisted and re-checked against feature permissions server-side.
- Map rendering dynamically imports Leaflet after hydration; provider calls use authenticated maps.functions with owner-scoped persistent cache and an atomic global limiter, avoiding SSR browser imports and per-instance throttles.
- Route ordering is isolated in route-planner.ts and tested against appointment priorities; stops link exact visit IDs and completion uses an authorized transactional RPC so unrelated routes are not completed.
- Subscriptions, trials, teams and per-feature gating run through commercial_action/can_use_feature/can_view_owner RPCs so plan rules are enforced in RLS, not only in menus.
- Stripe billing uses the user's own Stripe key via fetch helpers in src/lib/billing (server-only); access is granted only by the signature-verified, idempotent webhook at /api/public/stripe-webhook, never by the checkout return page.
- Visit results and route-plan saves run through invoker-rights RPCs (save_visit_result, save_route_plan) so CRM, follow-up and stop order commit atomically under RLS; companies with history are archived, and started/finished routes cannot be deleted or edited.
- Authenticated mobile navigation uses AppShell with route-derived active tabs and safe-area spacing; desktop keeps its sidebar so both views use the same authorized modules.
- The Hub chat uses AI Elements primitives with session-only message parts and full conversation history; recoverable configuration/data failures preserve the question without duplicating it on retry.
- Product photos use private Storage with staff-only direct access; public viewers receive five-minute links only after a server function verifies the exact photo belongs to a published product under anonymous RLS, preserving catalog viewing without bucket access.
