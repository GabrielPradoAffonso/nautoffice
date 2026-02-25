import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Role = "admin" | "operator" | "financial" | "viewer";

export interface AppUser {
  name: string;
  email: string;
  role: Role;
  status: "active" | "inactive";
  lastLogin: string;
}

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasRole: (...roles: Role[]) => boolean;
}

const demoUsers: Record<string, AppUser> = {
  "admin@demo.com": {
    name: "Admin Demo",
    email: "admin@demo.com",
    role: "admin",
    status: "active",
    lastLogin: "Hoje · 09:00",
  },
  "operator@demo.com": {
    name: "Operador Demo",
    email: "operator@demo.com",
    role: "operator",
    status: "active",
    lastLogin: "Hoje · 09:05",
  },
  "finance@demo.com": {
    name: "Financeiro Demo",
    email: "finance@demo.com",
    role: "financial",
    status: "active",
    lastLogin: "Hoje · 09:10",
  },
  "viewer@demo.com": {
    name: "Viewer Demo",
    email: "viewer@demo.com",
    role: "viewer",
    status: "active",
    lastLogin: "Hoje · 09:15",
  },
};

interface StoredAuthState {
  user: AppUser | null;
}

const STORAGE_KEY = "nautical-auth-state";

function loadInitialUser(): AppUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredAuthState;
    return parsed.user ?? null;
  } catch {
    return null;
  }
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(() => loadInitialUser());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const normalizedEmail = email.trim().toLowerCase();
    const match = demoUsers[normalizedEmail];
    if (!match || password !== "123456") {
      setLoading(false);
      setError("Credenciais inválidas. Verifique o email e a palavra-passe.");
      return;
    }

    setUser(match);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user: match } satisfies StoredAuthState),
      );
    }
    setLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const hasRole = useCallback(
    (...roles: Role[]) => {
      if (!user) return false;
      return roles.includes(user.role);
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      error,
      login,
      logout,
      hasRole,
    }),
    [user, loading, error, login, logout, hasRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}

