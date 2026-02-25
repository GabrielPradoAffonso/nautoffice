import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

type BoatStatus = "active" | "inspection-due" | "inactive";

interface Boat {
  id: string;
  name: string;
  registration: string;
  client: string;
  tieExpires: string;
  insuranceExpires: string;
  status: BoatStatus;
}

const boats: Boat[] = [
  {
    id: "BT-1001",
    name: "Sea Breeze 42",
    registration: "PT-1234-AA",
    client: "João Ribeiro",
    tieExpires: "15 Mar 2026",
    insuranceExpires: "10 Abr 2026",
    status: "active",
  },
  {
    id: "BT-1002",
    name: "Horizon 35",
    registration: "PT-5678-BB",
    client: "Ana Costa",
    tieExpires: "05 Mar 2026",
    insuranceExpires: "Vencido em 10 Fev 2026",
    status: "inspection-due",
  },
  {
    id: "BT-1003",
    name: "Blue Wave 28",
    registration: "PT-9012-CC",
    client: "Miguel Ferreira",
    tieExpires: "01 Jan 2027",
    insuranceExpires: "01 Jan 2027",
    status: "active",
  },
  {
    id: "BT-1004",
    name: "Atlantic Star",
    registration: "PT-3456-DD",
    client: "Empresa Costa Azul",
    tieExpires: "Sem data definida",
    insuranceExpires: "Sem seguro ativo",
    status: "inactive",
  },
];

function getBoatStatusBadge(status: BoatStatus) {
  if (status === "active") {
    return <Badge className="bg-success/10 text-success border-success/20">Ativo</Badge>;
  }
  if (status === "inspection-due") {
    return <Badge className="bg-warning/10 text-warning border-warning/20">Atenção prazos</Badge>;
  }
  return <Badge className="bg-muted text-muted-foreground border-transparent">Inativo</Badge>;
}

const Boats = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Embarcações</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Controlo das embarcações ligadas a cada cliente, com alertas de validade.
          </p>
        </div>
        <Button type="button" className="shrink-0">
          Nova embarcação
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome da embarcação, registo ou cliente"
              className="h-9 pl-9 typ-body-s-regular"
            />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Estado</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue placeholder="Todos os estados" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Ativo</SelectItem>
                <SelectItem value="inspection-due">Com prazos próximos</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Validade TIE</span>
            <Select defaultValue="90d">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30d">A vencer em 30 dias</SelectItem>
                <SelectItem value="60d">A vencer em 60 dias</SelectItem>
                <SelectItem value="90d">A vencer em 90 dias</SelectItem>
                <SelectItem value="all">Todas</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Seguro</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="valid">Com seguro ativo</SelectItem>
                <SelectItem value="expired">Seguro vencido</SelectItem>
                <SelectItem value="none">Sem seguro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border px-5 py-4">
          <p className="typ-heading-m-medium text-card-foreground">Lista de embarcações</p>
          <p className="typ-body-s-regular text-muted-foreground">
            Relação entre embarcações, proprietários e prazos de documentos.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Embarcação</th>
                <th className="px-5 py-3 text-left font-medium">Registo</th>
                <th className="px-5 py-3 text-left font-medium">Cliente</th>
                <th className="px-5 py-3 text-left font-medium">Validade TIE</th>
                <th className="px-5 py-3 text-left font-medium">Seguro</th>
                <th className="px-5 py-3 text-left font-medium">Estado</th>
                <th className="px-5 py-3 text-left font-medium" />
              </tr>
            </thead>
            <tbody>
              {boats.map((boat) => (
                <tr
                  key={boat.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                >
                  <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                    <Link to={`/boats/${boat.id}`} className="hover:text-primary hover:underline">
                      {boat.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{boat.registration}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">
                    <Link
                      to="/clients/CL-2026-001"
                      className="hover:text-primary hover:underline"
                    >
                      {boat.client}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{boat.tieExpires}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">
                    {boat.insuranceExpires}
                  </td>
                  <td className="px-5 py-3.5">{getBoatStatusBadge(boat.status)}</td>
                  <td className="px-5 py-3.5 text-right text-sm">
                    <Link
                      to={`/boats/${boat.id}`}
                      className="typ-body-s-medium text-primary hover:text-primary/90 hover:underline"
                    >
                      Ver detalhes
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Boats;

