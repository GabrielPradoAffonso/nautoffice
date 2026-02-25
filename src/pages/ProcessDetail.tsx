import { useParams, Link } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ProcessDetail = () => {
  const { processId } = useParams<{ processId: string }>();
  const displayId = processId ?? "NP-2026-001";

  const clientName = "João Ribeiro";
  const serviceType = "Renovação de registo de embarcação";

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <p className="typ-caption text-muted-foreground">Processo · {displayId}</p>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="typ-heading-l text-foreground">{serviceType}</h1>
            <StatusBadge status="in-progress" />
          </div>
          <p className="typ-body-l-regular text-muted-foreground">
            Cliente{" "}
            <Link
              to="/clients/CL-2026-001"
              className="text-primary hover:text-primary/90 hover:underline"
            >
              {clientName}
            </Link>{" "}
            · Embarcação Sea Breeze 42
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button">Gerar documento</Button>
          <Button type="button" variant="outline">
            Enviar WhatsApp
          </Button>
          <Button type="button" variant="outline">
            Atualizar estado
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-4 lg:col-span-2">
          {/* Document checklist */}
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Checklist de documentos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {[
                {
                  label: "Documento de identificação do proprietário",
                  status: "Recebido",
                  tone: "success",
                },
                {
                  label: "Comprovativo de morada",
                  status: "Em falta",
                  tone: "warning",
                },
                {
                  label: "Registo anterior da embarcação",
                  status: "Recebido",
                  tone: "success",
                },
                {
                  label: "Comprovativo de pagamento de taxas",
                  status: "Pendente",
                  tone: "info",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2"
                >
                  <div>
                    <p className="typ-body-s-medium text-card-foreground">{item.label}</p>
                    <p className="typ-caption text-muted-foreground">Visível apenas para a equipa.</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        item.tone === "success"
                          ? "inline-flex rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success"
                          : item.tone === "warning"
                            ? "inline-flex rounded-full bg-warning/10 px-2 py-0.5 text-xs font-medium text-warning"
                            : "inline-flex rounded-full bg-info/10 px-2 py-0.5 text-xs font-medium text-info"
                      }
                    >
                      {item.status}
                    </span>
                    <Button type="button" size="sm" variant="outline">
                      {item.status === "Recebido" ? "Ver ficheiro" : "Carregar"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Timeline */}
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Linha do tempo do processo</CardTitle>
            </CardHeader>
            <CardContent className="pt-1">
              <ol className="relative space-y-4 border-l border-border pl-4">
                <li className="space-y-0.5">
                  <div className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-success" />
                  <p className="typ-body-s-medium text-card-foreground">
                    Processo criado e dados do cliente validados
                  </p>
                  <p className="typ-caption text-muted-foreground">20 Fev 2026 · 09:32 · Marta</p>
                </li>
                <li className="space-y-0.5">
                  <div className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-success" />
                  <p className="typ-body-s-medium text-card-foreground">
                    Documentos iniciais recebidos e conferidos
                  </p>
                  <p className="typ-caption text-muted-foreground">20 Fev 2026 · 11:10 · Marta</p>
                </li>
                <li className="space-y-0.5">
                  <div className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-warning" />
                  <p className="typ-body-s-medium text-card-foreground">
                    A aguardar comprovativo de pagamento de taxas
                  </p>
                  <p className="typ-caption text-muted-foreground">Em curso · Lembrete automático diário</p>
                </li>
              </ol>
            </CardContent>
          </Card>
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Summary */}
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Resumo do processo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              <div className="space-y-0.5">
                <p className="typ-body-s-medium text-muted-foreground">Responsável</p>
                <p className="typ-body-s-regular text-card-foreground">Marta Oliveira</p>
              </div>
              <div className="space-y-0.5">
                <p className="typ-body-s-medium text-muted-foreground">Prazo interno</p>
                <p className="typ-body-s-regular text-card-foreground">28 Fev 2026</p>
              </div>
              <div className="space-y-0.5">
                <p className="typ-body-s-medium text-muted-foreground">Prioridade</p>
                <p className="typ-body-s-regular text-card-foreground">Alta</p>
              </div>
            </CardContent>
          </Card>

          {/* Files */}
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Ficheiros anexados</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              <div className="rounded-lg border border-border bg-background px-3 py-2">
                <p className="typ-body-s-medium text-card-foreground">
                  Identificacao_cliente.pdf
                </p>
                <p className="typ-caption text-muted-foreground">Carregado por Marta em 20 Fev 2026</p>
              </div>
              <div className="rounded-lg border border-border bg-background px-3 py-2">
                <p className="typ-body-s-medium text-card-foreground">
                  Registo_anterior_embarcacao.pdf
                </p>
                <p className="typ-caption text-muted-foreground">Carregado por Marta em 20 Fev 2026</p>
              </div>
              <Button type="button" variant="outline" size="sm" className="mt-1">
                Carregar novo ficheiro
              </Button>
            </CardContent>
          </Card>

          {/* Activity log */}
          <Card className="rounded-xl border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="typ-heading-m-medium">Atividade recente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0">
              {[
                "Marta adicionou nota interna sobre documentação em falta.",
                "Sistema enviou lembrete automático ao cliente via email.",
                "Bruno alterou o prazo interno do processo.",
              ].map((entry) => (
                <div key={entry} className="border-b border-border pb-2 last:border-0 last:pb-0">
                  <p className="typ-body-s-regular text-card-foreground">{entry}</p>
                  <p className="typ-caption text-muted-foreground">Há 2 horas</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ProcessDetail;

