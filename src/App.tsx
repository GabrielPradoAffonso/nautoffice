import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/lib/auth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import Clients from "./pages/Clients";
import ClientProfile from "./pages/ClientProfile";
import Boats from "./pages/Boats";
import BoatDetails from "./pages/BoatDetails";
import Services from "./pages/Services";
import ProcessDetail from "./pages/ProcessDetail";
import Documents from "./pages/Documents";
import CalendarPage from "./pages/CalendarPage";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Forbidden from "./pages/Forbidden";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route
              path="/dashboard"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<Index />} />}
            />
            <Route
              path="/clients"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<Clients />} />}
            />
            <Route
              path="/clients/:clientId"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<ClientProfile />} />}
            />
            <Route
              path="/boats"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<Boats />} />}
            />
            <Route
              path="/boats/:boatId"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<BoatDetails />} />}
            />
            <Route
              path="/services"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "viewer"]} element={<Services />} />}
            />
            <Route
              path="/services/:processId"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "viewer"]} element={<ProcessDetail />} />}
            />
            <Route
              path="/documents"
              element={<ProtectedRoute allowedRoles={["admin", "operator"]} element={<Documents />} />}
            />
            <Route
              path="/calendar"
              element={<ProtectedRoute allowedRoles={["admin", "operator", "financial", "viewer"]} element={<CalendarPage />} />}
            />
            <Route
              path="/finance"
              element={<ProtectedRoute allowedRoles={["admin", "financial"]} element={<Finance />} />}
            />
            <Route
              path="/reports"
              element={<ProtectedRoute allowedRoles={["admin", "financial"]} element={<Reports />} />}
            />
            <Route
              path="/settings"
              element={<ProtectedRoute allowedRoles={["admin"]} element={<Settings />} />}
            />
            <Route path="/login" element={<Login />} />
            <Route path="/forbidden" element={<Forbidden />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
