import { NavLink as RouterNavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Ship,
  Wrench,
  FileText,
  CalendarDays,
  DollarSign,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";

const navItems = [
  {
    title: "Painel",
    icon: LayoutDashboard,
    path: "/dashboard",
    roles: ["admin", "operator", "financial", "viewer"],
  },
  { title: "Clientes", icon: Users, path: "/clients", roles: ["admin", "operator", "financial", "viewer"] },
  { title: "Embarcações", icon: Ship, path: "/boats", roles: ["admin", "operator", "financial", "viewer"] },
  { title: "Serviços", icon: Wrench, path: "/services", roles: ["admin", "operator", "viewer"] },
  { title: "Documentos", icon: FileText, path: "/documents", roles: ["admin", "operator"] },
  { title: "Calendário", icon: CalendarDays, path: "/calendar", roles: ["admin", "operator", "financial", "viewer"] },
  { title: "Financeiro", icon: DollarSign, path: "/finance", roles: ["admin", "financial"] },
  { title: "Relatórios", icon: BarChart3, path: "/reports", roles: ["admin", "financial"] },
  { title: "Configurações", icon: Settings, path: "/settings", roles: ["admin"] },
] as const;

interface AppSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

export function AppSidebar({ collapsed = false, onToggle }: AppSidebarProps) {
  const location = useLocation();
  const { user } = useAuth();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 flex h-screen flex-col bg-sidebar text-sidebar-foreground transition-all duration-200",
        collapsed ? "w-16" : "w-60",
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-sidebar-border px-5",
          collapsed ? "justify-center" : "gap-2.5",
        )}
      >
        <img
          src="/vida-maritima-logo.png"
          alt="Vida Marítima - Escola Náutica e Despachante"
          className={cn(
            "block max-h-9 w-auto",
            collapsed && "max-w-9",
          )}
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems
          .filter((item) => !user || item.roles.includes(user.role))
          .map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <RouterNavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed ? "justify-center" : "gap-3",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
              )}
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" />
              {!collapsed && <span className="truncate">{item.title}</span>}
            </RouterNavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-3 py-3">
        {onToggle && (
          <button
            type="button"
            onClick={onToggle}
            className={cn(
              "inline-flex h-8 w-full items-center justify-center rounded-md text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
              collapsed
                ? "bg-sidebar-accent text-sidebar-accent-foreground hover:bg-sidebar-accent/80"
                : "gap-1.5 border border-sidebar-border bg-sidebar-accent/40 px-3 text-sidebar-accent-foreground hover:bg-sidebar-accent/60",
            )}
            aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Recolher menu</span>
              </>
            )}
          </button>
        )}
      </div>
    </aside>
  );
}
