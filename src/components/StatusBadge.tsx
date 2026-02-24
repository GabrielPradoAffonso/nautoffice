import { cn } from "@/lib/utils";

type Status = "completed" | "in-progress" | "pending" | "overdue" | "cancelled";

interface StatusBadgeProps {
  status: Status;
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  completed: { label: "Completed", className: "bg-success/10 text-success" },
  "in-progress": { label: "In Progress", className: "bg-info/10 text-info" },
  pending: { label: "Pending", className: "bg-warning/10 text-warning" },
  overdue: { label: "Overdue", className: "bg-destructive/10 text-destructive" },
  cancelled: { label: "Cancelled", className: "bg-muted text-muted-foreground" },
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
