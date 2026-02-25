import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth";

const DEMO_PASSWORD = "123456";

const demoAccounts = [
  { email: "admin@demo.com", role: "Admin" },
  { email: "operator@demo.com", role: "Operator" },
  { email: "finance@demo.com", role: "Financial" },
  { email: "viewer@demo.com", role: "Viewer" },
];

const Login = () => {
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState(DEMO_PASSWORD);
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: Location })?.from?.pathname ?? "/dashboard";

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    await login(email, password);
    navigate(from, { replace: true });
  }

  return (
    <DashboardLayout>
      <div className="flex min-h-[calc(100vh-96px)] items-center justify-center">
        <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-sm">
          <div className="mb-4">
            <h1 className="typ-heading-m-medium text-card-foreground">Acesso demo</h1>
            <p className="typ-body-s-regular text-muted-foreground">
              Utilize uma das contas de demonstração abaixo. Todas utilizam a mesma palavra-passe.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="typ-body-s-medium text-muted-foreground" htmlFor="email">
                Email
              </label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="typ-body-s-regular"
              />
            </div>

            <div className="space-y-1">
              <label className="typ-body-s-medium text-muted-foreground" htmlFor="password">
                Palavra-passe
              </label>
              <Input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="typ-body-s-regular"
              />
            </div>

            {error && <p className="typ-body-s-regular text-destructive">{error}</p>}

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading ? "A autenticar..." : "Entrar"}
            </Button>
          </form>

          <div className="mt-6 rounded-lg border border-border bg-background p-3">
            <p className="typ-body-s-medium text-card-foreground mb-1">Credenciais de demonstração</p>
            <p className="typ-body-s-regular text-muted-foreground mb-2">
              Palavra-passe para todas as contas: <span className="font-semibold">{DEMO_PASSWORD}</span>
            </p>
            <ul className="space-y-1">
              {demoAccounts.map((acc) => (
                <li key={acc.email}>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(acc.email);
                      setPassword(DEMO_PASSWORD);
                    }}
                    className="typ-body-s-regular text-primary hover:text-primary/90 hover:underline"
                  >
                    {acc.role}: {acc.email}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Login;

