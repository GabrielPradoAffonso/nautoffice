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
  { id: "NP-2026-001", client: "João Ribeiro", boat: "Sea Breeze 42", service: "Annual Inspection", status: "completed", date: "Feb 20, 2026" },
  { id: "NP-2026-002", client: "Ana Costa", boat: "Horizon 35", service: "Engine Overhaul", status: "in-progress", date: "Feb 22, 2026" },
  { id: "NP-2026-003", client: "Carlos Mendes", boat: "Atlantic Star", service: "Registration Renewal", status: "pending", date: "Feb 23, 2026" },
  { id: "NP-2026-004", client: "Sofia Almeida", boat: "Blue Wave 28", service: "Safety Certification", status: "overdue", date: "Feb 18, 2026" },
  { id: "NP-2026-005", client: "Miguel Ferreira", boat: "Porto Fino", service: "Hull Cleaning", status: "in-progress", date: "Feb 24, 2026" },
  { id: "NP-2026-006", client: "Rita Oliveira", boat: "Ocean Pearl", service: "Insurance Renewal", status: "completed", date: "Feb 19, 2026" },
];

export function RecentProcesses() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-sm">
      <div className="border-b border-border px-5 py-4">
        <h3 className="text-sm font-semibold text-card-foreground">Recent Processes</h3>
        <p className="text-xs text-muted-foreground">Latest service requests and operations</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="px-5 py-3 text-left font-medium">Process ID</th>
              <th className="px-5 py-3 text-left font-medium">Client</th>
              <th className="px-5 py-3 text-left font-medium">Boat</th>
              <th className="px-5 py-3 text-left font-medium">Service</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
              <th className="px-5 py-3 text-left font-medium">Date</th>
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
