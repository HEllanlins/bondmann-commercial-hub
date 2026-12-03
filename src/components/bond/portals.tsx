import { type JSX } from "react";
import { Link } from "@tanstack/react-router";
import {
  Building2,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Map,
  Menu,
  Package,
  Route as RouteIcon,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
  LogOut,
  ArrowUpRight,
  UserRound,
  FileBarChart2,
  Handshake,
  Clock3,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppShell as Shell } from "@/components/bond/app-shell";
import { Assistant } from "@/components/bond/assistant";
import { useAuth } from "@/lib/auth/use-auth";
import { UsersAdmin } from "@/components/bond/users-admin";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { MyRequests } from "@/components/platform/product-requests";
import { LockedFeature, SubscriptionBanner, useHubContext } from "@/components/platform/commercial";
import { Dashboard, Prospeccao, Empresas, Rotas } from "@/components/hub/modules-field";
import {
  CRM,
  Visitas,
  FollowUps,
  Produtos,
  Relatorios,
  Configuracoes,
  NotificationBell,
  HubAssistant,
} from "@/components/hub/modules-office";
export function ClientPortal() {
  const { fullName, user } = useAuth();
  return (
    <Shell>
      <p className="text-xs font-bold uppercase text-aqua">Portal Bondmann / Cliente</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
        Olá, {fullName?.split(" ")[0] || user?.email?.split("@")[0] || "cliente"}.
      </h1>
      <p className="mt-3 text-steel">
        Explore o catálogo e encontre os próximos caminhos para sua operação.
      </p>
      <div className="mt-9 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Produtos", "Consulte o catálogo publicado.", "/produtos", Package],
          ["Soluções", "Explore aplicações e segmentos.", "/solucoes", Sparkles],
          ["Serviços", "Conheça o atendimento disponível.", "/servicos", ClipboardList],
          ["Contato", "Canais oficiais em atualização.", "/contato", Handshake],
        ].map(([title, desc, to, Icon]) => (
          <Link
            to={to as "/produtos" | "/solucoes" | "/servicos" | "/contato"}
            key={title as string}
            className="glass rounded-md border border-border p-6"
          >
            {(() => {
              const I = Icon as LucideIcon;
              return <I className="size-6 text-aqua" />;
            })()}
            <h2 className="mt-8 font-bold">{title as string}</h2>
            <p className="mt-2 text-sm text-steel">{desc as string}</p>
            <ArrowUpRight className="mt-5 size-4 text-aqua" />
          </Link>
        ))}
      </div>
      <div className="mt-10 grid gap-7 xl:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-xl font-bold">Seu espaço</h2>
          <div className="mt-4 rounded-md border border-border bg-card p-6">
            <UserRound className="size-6 text-aqua" />
            <p className="mt-5 font-bold">Perfil</p>
            <p className="mt-2 break-all text-sm text-steel">{user?.email}</p>
            <p className="mt-1 text-xs text-steel">Acesso de cliente</p>
          </div>
          <div className="mt-4 rounded-md border border-border bg-card p-6">
            <h3 className="font-bold">Atendimento</h3>
            <p className="mt-2 text-sm text-steel">
              Canais de contato serão disponibilizados após confirmação dos dados oficiais.
            </p>
            <Button asChild variant="link" className="mt-3 px-0">
              <Link to="/contato">
                Ver contato <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-bold">Assistente</h2>
          <Assistant mode="cliente" />
        </div>
      </div>
      <MyRequests />
    </Shell>
  );
}
const HUB: Record<string, () => JSX.Element> = {
  Dashboard,
  Prospecção: Prospeccao,
  Empresas,
  Rotas,
  CRM,
  Visitas,
  "Follow-ups": FollowUps,
  Produtos,
  Relatórios: Relatorios,
  "Assistente IA": HubAssistant,
  Configurações: Configuracoes,
};
const DESC: Record<string, string> = {
  Dashboard: "Suas atividades e indicadores, atualizados conforme você usa os módulos.",
  Prospecção: "Encontre potenciais clientes por região, segmento e atividade.",
  Empresas: "Cadastro central das empresas conhecidas.",
  Rotas: "Monte e siga sua rota de visitas.",
  CRM: "Acompanhe oportunidades no funil comercial.",
  Visitas: "Agende e registre visitas.",
  "Follow-ups": "Próximas ações comerciais.",
  Produtos: "Gerencie o catálogo e a disponibilidade.",
  Relatórios: "Indicadores baseados nos dados reais.",
  "Assistente IA": "Pergunte sobre seus dados ou sobre como usar a plataforma.",
  Usuários: "Gerencie acessos.",
  Configurações: "Perfil, conta e preferências.",
};
const FEATURE: Record<string, string> = {
  Dashboard: "dashboard",
  Prospecção: "prospeccao",
  Empresas: "clientes",
  Rotas: "rotas",
  CRM: "crm",
  Visitas: "visitas",
  "Follow-ups": "followups",
  Produtos: "produtos",
  Relatórios: "relatorios",
  "Assistente IA": "ia",
};
export function StaffPortal({ module }: { module: string }) {
  const { role, fullName } = useAuth();
  const ctx = useHubContext();
  const key = FEATURE[module];
  const allowed =
    !key ||
    ctx.data?.staff ||
    (ctx.data?.features ?? []).includes(key) ||
    (key === "clientes" && (ctx.data?.features ?? []).includes("prospeccao"));
  const M = allowed ? HUB[module] : () => <LockedFeature name={module} />;
  return (
    <Shell staff activeModule={module}>
      <div className="portal-heading">
        <p className="text-xs font-bold uppercase text-aqua">
          Hub comercial / {role ? ROLE_LABELS[role] : ""}
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          {module === "Dashboard" ? `Olá, ${fullName?.split(" ")[0] || "equipe"}.` : module}
        </h1>
        <p className="mt-3 text-steel">{DESC[module]}</p>
        <div className="mt-6">
          <SubscriptionBanner />
        </div>
      </div>
      {ctx.isPending ? (
        <p className="mt-8 text-steel">Carregando…</p>
      ) : module === "Usuários" ? (
        <UsersAdmin />
      ) : M ? (
        <M />
      ) : null}
    </Shell>
  );
}
