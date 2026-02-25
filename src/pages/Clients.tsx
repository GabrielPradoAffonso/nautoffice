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
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

type ClientStatus = "active" | "inactive" | "vip";

interface Client {
  id: string;
  name: string;
  document: string;
  phone: string;
  status: ClientStatus;
  lastService: string;
}

const clients: Client[] = [
  {
    id: "CL-2026-001",
    name: "João Ribeiro",
    document: "123.456.789-00",
    phone: "+351 912 345 678",
    status: "active",
    lastService: "Renovação de registo · 20 Fev 2026",
  },
  {
    id: "CL-2026-002",
    name: "Ana Costa",
    document: "987.654.321-00",
    phone: "+351 965 432 100",
    status: "vip",
    lastService: "Inspeção anual · 15 Fev 2026",
  },
  {
    id: "CL-2026-003",
    name: "Miguel Ferreira",
    document: "45.678.901/0001-12",
    phone: "+351 934 221 890",
    status: "active",
    lastService: "Renovação de seguro · 10 Fev 2026",
  },
  {
    id: "CL-2026-004",
    name: "Carla Mendes",
    document: "56.789.012/0001-34",
    phone: "+351 917 330 456",
    status: "inactive",
    lastService: "Último serviço em Ago 2025",
  },
];

function getClientStatusBadge(status: ClientStatus) {
  if (status === "active") {
    return <Badge className="bg-success/10 text-success border-success/20">Ativo</Badge>;
  }

  if (status === "vip") {
    return <Badge className="bg-primary text-primary-foreground border-transparent">VIP</Badge>;
  }

  return <Badge className="bg-muted text-muted-foreground border-transparent">Inativo</Badge>;
}

const Clients = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Clientes</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Gestão centralizada dos clientes e respetivos serviços.
          </p>
        </div>
        <Button type="button" className="shrink-0">
          Novo cliente
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por nome, CPF/CNPJ ou telefone"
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
                <SelectItem value="vip">VIP</SelectItem>
                <SelectItem value="inactive">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Tipo de serviço</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue placeholder="Todos os tipos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="registry">Registo e renovação</SelectItem>
                <SelectItem value="inspection">Inspeções</SelectItem>
                <SelectItem value="insurance">Seguros</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Último serviço</span>
            <Select defaultValue="90d">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Últimos 7 dias</SelectItem>
                <SelectItem value="30d">Últimos 30 dias</SelectItem>
                <SelectItem value="90d">Últimos 90 dias</SelectItem>
                <SelectItem value="all">Todo o histórico</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border px-5 py-4">
          <p className="typ-heading-m-medium text-card-foreground">Lista de clientes</p>
          <p className="typ-body-s-regular text-muted-foreground">
            Visão geral dos clientes ativos, inativos e VIP.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Nome</th>
                <th className="px-5 py-3 text-left font-medium">CPF/CNPJ</th>
                <th className="px-5 py-3 text-left font-medium">Telefone</th>
                <th className="px-5 py-3 text-left font-medium">Estado</th>
                <th className="px-5 py-3 text-left font-medium">Último serviço</th>
                <th className="px-5 py-3 text-left font-medium" />
              </tr>
            </thead>
            <tbody>
              {clients.map((client) => (
                <tr
                  key={client.id}
                  className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                >
                  <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                    <Link
                      to={`/clients/${client.id}`}
                      className="hover:text-primary hover:underline"
                    >
                      {client.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{client.document}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">{client.phone}</td>
                  <td className="px-5 py-3.5">{getClientStatusBadge(client.status)}</td>
                  <td className="px-5 py-3.5 text-sm text-muted-foreground">
                    {client.lastService}
                  </td>
                  <td className="px-5 py-3.5 text-right text-sm">
                    <Link
                      to={`/clients/${client.id}`}
                      className="typ-body-s-medium text-primary hover:text-primary/90 hover:underline"
                    >
                      Ver perfil
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3">
          <p className="typ-caption text-muted-foreground">Mostrando 1–4 de 24 clientes</p>
          <Pagination className="w-auto">
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Clients;

