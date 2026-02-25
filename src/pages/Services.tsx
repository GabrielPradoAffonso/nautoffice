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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

type Status = "completed" | "in-progress" | "pending" | "overdue";

interface Process {
  id: string;
  client: string;
  boat: string;
  service: string;
  status: Status;
  module: string;
  owner: string;
  date: string;
}

const processes: Process[] = [
  {
    id: "NP-2026-001",
    client: "João Ribeiro",
    boat: "Sea Breeze 42",
    service: "Renovação de registo",
    status: "in-progress",
    module: "Registos",
    owner: "Marta Oliveira",
    date: "20 Fev 2026",
  },
  {
    id: "NP-2026-002",
    client: "Ana Costa",
    boat: "Horizon 35",
    service: "Inspeção anual",
    status: "pending",
    module: "Inspeções",
    owner: "Bruno Costa",
    date: "22 Fev 2026",
  },
  {
    id: "NP-2026-003",
    client: "Miguel Ferreira",
    boat: "Blue Wave 28",
    service: "Renovação de seguro",
    status: "completed",
    module: "Seguros",
    owner: "Inês Silva",
    date: "18 Fev 2026",
  },
  {
    id: "NP-2026-004",
    client: "Empresa Costa Azul",
    boat: "Atlantic Star",
    service: "Regularização documental",
    status: "overdue",
    module: "Registos",
    owner: "Pedro Santos",
    date: "10 Fev 2026",
  },
];

const Services = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Serviços e processos</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Acompanhe o ciclo completo dos processos em andamento no escritório.
          </p>
        </div>
        <Button type="button" className="shrink-0">
          Novo processo
        </Button>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Pesquisar por cliente, embarcação ou nº do processo"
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
                <SelectItem value="pending">A aguardar documentos</SelectItem>
                <SelectItem value="in-progress">Em progresso</SelectItem>
                <SelectItem value="completed">Concluído</SelectItem>
                <SelectItem value="overdue">Atrasado</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Módulo</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue placeholder="Todos os módulos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="registry">Registos e renovação</SelectItem>
                <SelectItem value="inspection">Inspeções</SelectItem>
                <SelectItem value="insurance">Seguros</SelectItem>
                <SelectItem value="other">Outros serviços</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Responsável</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="marta">Marta Oliveira</SelectItem>
                <SelectItem value="bruno">Bruno Costa</SelectItem>
                <SelectItem value="ines">Inês Silva</SelectItem>
                <SelectItem value="pedro">Pedro Santos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Views */}
      <Tabs defaultValue="table" className="space-y-4">
        <TabsList>
          <TabsTrigger value="table">Vista em tabela</TabsTrigger>
          <TabsTrigger value="kanban">Vista em kanban</TabsTrigger>
        </TabsList>

        <TabsContent value="table">
          <div className="rounded-xl border border-border bg-card shadow-sm">
            <div className="border-b border-border px-5 py-4">
              <p className="typ-heading-m-medium text-card-foreground">Lista de processos</p>
              <p className="typ-body-s-regular text-muted-foreground">
                Visualização tabular dos processos por estado, módulo e responsável.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="px-5 py-3 text-left font-medium">Nº Processo</th>
                    <th className="px-5 py-3 text-left font-medium">Cliente</th>
                    <th className="px-5 py-3 text-left font-medium">Embarcação</th>
                    <th className="px-5 py-3 text-left font-medium">Serviço</th>
                    <th className="px-5 py-3 text-left font-medium">Módulo</th>
                    <th className="px-5 py-3 text-left font-medium">Estado</th>
                    <th className="px-5 py-3 text-left font-medium">Responsável</th>
                    <th className="px-5 py-3 text-left font-medium">Atualizado em</th>
                  </tr>
                </thead>
                <tbody>
                  {processes.map((p) => (
                    <tr
                      key={p.id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                    >
                      <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                        <Link
                          to={`/services/${p.id}`}
                          className="hover:text-primary hover:underline"
                        >
                          {p.id}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-sm text-card-foreground">{p.client}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.boat}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.service}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.module}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.owner}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="kanban">
          <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <p className="typ-heading-m-medium text-card-foreground">Kanban de processos</p>
              <p className="typ-body-s-regular text-muted-foreground">
                Organização visual por estado do processo.
              </p>
            </div>
            <div className="grid gap-4 overflow-x-auto md:grid-cols-4">
              {["pending", "in-progress", "completed", "overdue"].map((column) => (
                <div key={column} className="min-w-[220px] rounded-lg bg-muted/40 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <p className="typ-body-s-medium text-muted-foreground">
                      {column === "pending" && "A aguardar documentos"}
                      {column === "in-progress" && "Em progresso"}
                      {column === "completed" && "Concluído"}
                      {column === "overdue" && "Atrasado"}
                    </p>
                    <span className="typ-caption text-muted-foreground">
                      {
                        processes.filter((p) => p.status === column)
                          .length
                      }
                    </span>
                  </div>
                  <div className="space-y-2">
                    {processes
                      .filter((p) => p.status === column)
                      .map((p) => (
                        <Link
                          key={p.id}
                          to={`/services/${p.id}`}
                          className="block rounded-lg border border-border bg-background px-3 py-2 hover:border-primary/50 hover:bg-muted/50"
                        >
                          <p className="typ-body-s-medium text-card-foreground">{p.service}</p>
                          <p className="typ-body-s-regular text-muted-foreground">
                            {p.client} · {p.boat}
                          </p>
                          <p className="typ-caption text-muted-foreground">Resp. {p.owner}</p>
                        </Link>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default Services;

