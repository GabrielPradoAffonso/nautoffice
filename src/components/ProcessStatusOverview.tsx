import { StatusBadge } from "@/components/StatusBadge";

type Status = "completed" | "in-progress" | "pending" | "overdue" | "cancelled";

const statusSummary: { status: Status; count: number }[] = [
  { status: "completed", count: 24 },
  { status: "in-progress", count: 12 },
  { status: "pending", count: 8 },
  { status: "overdue", count: 3 },
  { status: "cancelled", count: 2 },
];

export function ProcessStatusOverview() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-card-foreground">Estado dos Processos</h3>
        <p className="text-xs text-muted-foreground">Distribuição atual</p>
      </div>
      <div className="space-y-3">
        {statusSummary.map(({ status, count }) => (
          <div key={status} className="flex items-center justify-between">
            <StatusBadge status={status} />
            <span className="text-sm font-semibold text-card-foreground">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
