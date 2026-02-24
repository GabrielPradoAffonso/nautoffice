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
  Anchor,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Painel", icon: LayoutDashboard, path: "/" },
  { title: "Clientes", icon: Users, path: "/clients" },
  { title: "Embarcações", icon: Ship, path: "/boats" },
  { title: "Serviços", icon: Wrench, path: "/services" },
  { title: "Documentos", icon: FileText, path: "/documents" },
  { title: "Calendário", icon: CalendarDays, path: "/calendar" },
  { title: "Financeiro", icon: DollarSign, path: "/finance" },
  { title: "Relatórios", icon: BarChart3, path: "/reports" },
  { title: "Configurações", icon: Settings, path: "/settings" },
];

export function AppSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col bg-sidebar text-sidebar-foreground">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-sidebar-border px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-accent">
          <Anchor className="h-5 w-5 text-sidebar-accent-foreground" />
        </div>
        <div>
        <h1 className="text-sm font-semibold text-sidebar-primary">NautOffice</h1>
          <p className="text-[11px] text-sidebar-muted">Gestão Náutica</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <RouterNavLink
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
              )}
            >
              <item.icon className="h-[18px] w-[18px] shrink-0" />
              <span>{item.title}</span>
            </RouterNavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border px-4 py-3">
        <p className="text-[11px] text-sidebar-muted">© 2026 NautOffice</p>
      </div>
    </aside>
  );
}
