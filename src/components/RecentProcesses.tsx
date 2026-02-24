import { StatusBadge } from "@/components/StatusBadge";

type Status = "completed" | "in-progress" | "pending" | "overdue" | "cancelled";

interface Process {
  id: string;
  client: string;
  boat: string;
  service: string;
  status: Status;
  date: string;
}

const processes: Process[] = [
  { id: "NP-2026-001", client: "João Ribeiro", boat: "Sea Breeze 42", service: "Inspeção Anual", status: "completed", date: "20 Fev, 2026" },
  { id: "NP-2026-002", client: "Ana Costa", boat: "Horizon 35", service: "Revisão de Motor", status: "in-progress", date: "22 Fev, 2026" },
  { id: "NP-2026-003", client: "Carlos Mendes", boat: "Atlantic Star", service: "Renovação de Registo", status: "pending", date: "23 Fev, 2026" },
  { id: "NP-2026-004", client: "Sofia Almeida", boat: "Blue Wave 28", service: "Certificação de Segurança", status: "overdue", date: "18 Fev, 2026" },
  { id: "NP-2026-005", client: "Miguel Ferreira", boat: "Porto Fino", service: "Limpeza de Casco", status: "in-progress", date: "24 Fev, 2026" },
  { id: "NP-2026-006", client: "Rita Oliveira", boat: "Ocean Pearl", service: "Renovação de Seguro", status: "completed", date: "19 Fev, 2026" },
];

export function RecentProcesses() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-sm font-semibold text-card-foreground">Processos Recentes</h3>
        <p className="text-xs text-muted-foreground">Últimos pedidos de serviço e operações</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-5 py-3 text-left font-medium">Nº Processo</th>
              <th className="px-5 py-3 text-left font-medium">Cliente</th>
              <th className="px-5 py-3 text-left font-medium">Embarcação</th>
              <th className="px-5 py-3 text-left font-medium">Serviço</th>
              <th className="px-5 py-3 text-left font-medium">Estado</th>
              <th className="px-5 py-3 text-left font-medium">Data</th>
            </tr>
          </thead>
          <tbody>
            {processes.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">{p.id}</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">{p.client}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.boat}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.service}</td>
                <td className="px-5 py-3.5"><StatusBadge status={p.status} /></td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
