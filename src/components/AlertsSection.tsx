import { AlertTriangle, Info, Clock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function AlertsSection() {
  return (
    <section className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="typ-heading-m-medium text-card-foreground">Avisos e alertas</h2>
        <span className="typ-body-s-regular text-muted-foreground">Atualizado há 5 minutos</span>
      </div>

      <div className="space-y-3">
        <Alert className="border-warning/40 bg-warning/5">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <div>
            <AlertTitle className="typ-heading-s-medium">Vistorias próximas do vencimento</AlertTitle>
            <AlertDescription className="typ-body-s-regular">
              4 embarcações com vistoria agendada para os próximos 7 dias. Revise a agenda com a equipe.
            </AlertDescription>
          </div>
        </Alert>

        <Alert className="border-success/40 bg-success/5">
          <Info className="h-4 w-4 text-success" />
          <div>
            <AlertTitle className="typ-heading-s-medium">Processos concluídos hoje</AlertTitle>
            <AlertDescription className="typ-body-s-regular">
              8 processos foram finalizados nas últimas 24 horas. Considere enviar um resumo aos clientes.
            </AlertDescription>
          </div>
        </Alert>

        <Alert className="border-border bg-background">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <div>
            <AlertTitle className="typ-heading-s-medium">Pendências internas</AlertTitle>
            <AlertDescription className="typ-body-s-regular">
              3 tarefas aguardando aprovação de um responsável. Priorize as de maior impacto na operação.
            </AlertDescription>
          </div>
        </Alert>
      </div>
    </section>
  );
}

