import { Navigate, useLocation } from "react-router-dom";
import type { ReactElement } from "react";
import { Role, useAuth } from "@/lib/auth";

interface ProtectedRouteProps {
  allowedRoles: Role[];
  element: ReactElement;
}

export function ProtectedRoute({ allowedRoles, element }: ProtectedRouteProps) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/forbidden" replace />;
  }

  return element;
}

