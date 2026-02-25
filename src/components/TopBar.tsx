import { Bell, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function TopBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials =
    user?.name
      ?.split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "VM";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-card px-6">
      {/* Search */}
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Pesquisar clientes, embarcações, serviços…"
          className="h-9 border-0 bg-secondary pl-9 text-sm focus-visible:ring-1 focus-visible:ring-ring"
        />
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>

        {/* User */}
        {user && (
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="flex items-center gap-3 rounded-lg px-1 py-1 text-left transition-colors hover:bg-secondary"
              >
                <div className="hidden text-right sm:block">
                  <p className="text-sm font-medium text-foreground">{user.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {user.role === "admin" && "Admin"}
                    {user.role === "operator" && "Operador"}
                    {user.role === "financial" && "Financeiro"}
                    {user.role === "viewer" && "Viewer"}
                  </p>
                </div>
                <Avatar className="h-9 w-9 border-2 border-border">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-sm">
              <DialogHeader>
                <DialogTitle className="typ-heading-m-medium">Terminar sessão</DialogTitle>
                <DialogDescription className="typ-body-s-regular">
                  Tem a certeza de que pretende terminar sessão nesta conta?
                </DialogDescription>
              </DialogHeader>
              <div className="mb-2 rounded-lg border border-border bg-muted/40 px-3 py-2">
                <p className="typ-body-s-medium text-card-foreground">{user.name}</p>
                <p className="typ-caption text-muted-foreground">{user.email}</p>
              </div>
              <DialogFooter className="flex flex-row justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    // Close handled by Dialog primitive via outside click / Esc
                  }}
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate("/login", { replace: true });
                  }}
                >
                  Terminar sessão
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </header>
  );
}
