import { cn } from "@/lib/utils";

type Status = "completed" | "in-progress" | "pending" | "overdue" | "cancelled";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  completed: { label: "Concluído", className: "bg-success/10 text-success" },
  "in-progress": { label: "Em Progresso", className: "bg-info/10 text-info" },
  pending: { label: "Pendente", className: "bg-warning/10 text-warning" },
  overdue: { label: "Atrasado", className: "bg-destructive/10 text-destructive" },
  cancelled: {
    label: "Cancelado",
    className: "border border-border bg-background text-muted-foreground line-through",
  },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        config.className
      )}
    >
      {config.label}
    </span>
  );
}
