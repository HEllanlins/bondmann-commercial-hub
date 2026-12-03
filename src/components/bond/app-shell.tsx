import { useEffect, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Menu,
  Package,
  Route,
  Search,
  Settings,
  Users,
  X,
  LogOut,
  ArrowUpRight,
  FileBarChart2,
  Handshake,
  Clock3,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Access } from "@/components/bond/access";
import { useAuth } from "@/lib/auth/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { ThemeToggle } from "@/lib/theme";
import { NotificationBell } from "@/components/hub/modules-office";

const items = [
  ["Dashboard", LayoutDashboard],
  ["Prospecção", Search],
  ["Empresas", Building2],
  ["Rotas", Route],
  ["CRM", Handshake],
  ["Visitas", CalendarDays],
  ["Follow-ups", Clock3],
  ["Produtos", Package],
  ["Relatórios", FileBarChart2],
  ["Assistente IA", MessageCircle],
  ["Usuários", Users],
  ["Configurações", Settings],
] as const;
const primary = [
  ["Dashboard", "Início", LayoutDashboard],
  ["Rotas", "Rotas", Route],
  ["Visitas", "Visitas", CalendarDays],
  ["Assistente IA", "Assistente", MessageCircle],
] as const;
const clientItems = [
  ["Visão geral", "/cliente", LayoutDashboard],
  ["Produtos", "/produtos", Package],
  ["Soluções", "/solucoes", Building2],
  ["Serviços", "/servicos", ClipboardList],
  ["Contato", "/contato", Handshake],
] as const;

export function AppShell({
  children,
  staff = false,
  activeModule = "Dashboard",
}: {
  children: ReactNode;
  staff?: boolean;
  activeModule?: string;
}) {
  const { fullName, user, role } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  async function logout() {
    await queryClient.cancelQueries();
    queryClient.clear();
    sessionStorage.removeItem("bond-access");
    localStorage.removeItem("bond-access-intent");
    await supabase.auth.signOut();
    void navigate({ to: "/login", replace: true });
  }
  return (
    <Access staff={staff}>
      <div
        className="app-shell min-h-screen bg-background lg:grid lg:grid-cols-[250px_1fr]"
        data-module={activeModule}
      >
        <aside
          className={`${open ? "flex" : "hidden"} app-menu fixed inset-0 z-50 flex-col bg-background p-5 lg:sticky lg:top-0 lg:flex lg:h-screen lg:border-r lg:border-border lg:p-6`}
          aria-label="Navegação Bondmann"
        >
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
            <Link to="/" className="flex min-w-0 items-center gap-2 font-display text-lg font-bold">
              <img src="/icons/icon-192.png" alt="" className="size-9 shrink-0 rounded-md" />
              Bondmann
            </Link>
            <Button
              className="lg:hidden"
              variant="ghost"
              size="icon"
              aria-label="Fechar menu"
              onClick={() => setOpen(false)}
            >
              <X />
            </Button>
          </div>
          <p className="mt-3 text-xs text-steel">{staff ? "HUB COMERCIAL" : "PORTAL DO CLIENTE"}</p>
          <nav
            aria-label="Menu principal"
            className="mt-6 grid min-h-0 grid-cols-2 gap-2 overflow-y-auto lg:flex lg:flex-col lg:gap-1"
          >
            {staff
              ? items
                  .filter(([label]) => role === "admin" || label !== "Usuários")
                  .map(([label, Icon]) => (
                    <Button
                      asChild
                      key={label}
                      variant={activeModule === label ? "secondary" : "ghost"}
                      className="h-auto min-h-16 justify-start whitespace-normal rounded-md border border-border px-3 py-3 text-left lg:min-h-0 lg:border-0"
                    >
                      <Link
                        to="/painel"
                        search={{ modulo: label }}
                        onClick={() => setOpen(false)}
                        aria-current={activeModule === label ? "page" : undefined}
                      >
                        <Icon className="shrink-0 text-aqua" />
                        <span className="min-w-0">{label}</span>
                      </Link>
                    </Button>
                  ))
              : clientItems.map(([label, to, Icon]) => (
                  <Button
                    asChild
                    key={label}
                    variant="ghost"
                    className="h-16 justify-start rounded-md border border-border lg:h-11 lg:border-0"
                  >
                    <Link to={to} onClick={() => setOpen(false)}>
                      <Icon />
                      {label}
                    </Link>
                  </Button>
                ))}
          </nav>
          <div className="mt-auto border-t border-border pt-5">
            <p className="truncate text-sm font-bold">{fullName || user?.email || "Minha conta"}</p>
            <p className="mt-1 text-xs text-steel">{role ? ROLE_LABELS[role] : "Cliente"}</p>
            <Button variant="ghost" className="mt-3 justify-start" onClick={() => void logout()}>
              <LogOut />
              Sair da conta
            </Button>
          </div>
        </aside>
        <div className="min-w-0">
          <header className="app-header sticky top-0 z-30 grid min-h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-background px-4 lg:static lg:min-h-20 lg:px-10">
            <div className="flex min-w-0 items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 lg:hidden"
                aria-label="Abrir menu"
                onClick={() => setOpen(true)}
              >
                <Menu />
              </Button>
              <img
                src="/icons/icon-192.png"
                alt=""
                className="size-7 shrink-0 rounded-md lg:hidden"
              />
              <span className="truncate text-sm font-semibold">
                {staff
                  ? activeModule === "Dashboard"
                    ? "Bondmann"
                    : activeModule
                  : "Área do cliente"}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-3">
              {staff ? <NotificationBell /> : null}
              <ThemeToggle />
              <Button asChild variant="link" size="sm" className="hidden lg:inline-flex">
                <Link to="/">
                  Ver site
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </header>
          <main className="app-main mx-auto max-w-7xl px-4 py-5 lg:px-10 lg:py-9">{children}</main>
        </div>
        <nav
          aria-label="Navegação inferior"
          className="app-bottom-nav fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-card px-1 pt-2 lg:hidden"
        >
          {staff
            ? primary.map(([module, label, Icon]) => (
                <Button
                  asChild
                  key={module}
                  variant="ghost"
                  className={`h-14 min-w-0 flex-col gap-1 rounded-md px-0 text-[11px] ${activeModule === module ? "bg-secondary text-primary" : "text-steel"}`}
                >
                  <Link
                    to="/painel"
                    search={{ modulo: module }}
                    aria-current={activeModule === module ? "page" : undefined}
                  >
                    <Icon className="size-5" />
                    {label}
                  </Link>
                </Button>
              ))
            : clientItems.slice(0, 4).map(([label, to, Icon]) => (
                <Button
                  asChild
                  key={label}
                  variant="ghost"
                  className="h-14 min-w-0 flex-col gap-1 px-0 text-[11px]"
                >
                  <Link to={to}>
                    <Icon className="size-5" />
                    {label === "Visão geral" ? "Início" : label}
                  </Link>
                </Button>
              ))}
          <Button
            variant="ghost"
            className="h-14 min-w-0 flex-col gap-1 rounded-md px-0 text-[11px]"
            aria-label="Mais opções"
            onClick={() => setOpen(true)}
          >
            <Menu className="size-5" />
            Mais
          </Button>
        </nav>
      </div>
    </Access>
  );
}
