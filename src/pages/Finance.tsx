import { DashboardLayout } from "@/components/DashboardLayout";
import { KpiCard } from "@/components/KpiCard";
import { FinanceChart } from "@/components/FinanceChart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Clock, AlertTriangle, BarChart3 } from "lucide-react";

interface ReceivableRow {
  id: string;
  client: string;
  service: string;
  amount: string;
  dueDate: string;
  status: "paid" | "pending" | "overdue";
}

const receivables: ReceivableRow[] = [
  {
    id: "RC-001",
    client: "João Ribeiro",
    service: "Renovação de registo",
    amount: "€ 450,00",
    dueDate: "25 Fev 2026",
    status: "pending",
  },
  {
    id: "RC-002",
    client: "Ana Costa",
    service: "Inspeção anual",
    amount: "€ 320,00",
    dueDate: "15 Fev 2026",
    status: "paid",
  },
  {
    id: "RC-003",
    client: "Empresa Costa Azul",
    service: "Regularização documental",
    amount: "€ 1.200,00",
    dueDate: "10 Fev 2026",
    status: "overdue",
  },
];

function getReceivableStatusBadge(status: ReceivableRow["status"]) {
  if (status === "paid") {
    return <Badge className="bg-success/10 text-success border-success/20">Pago</Badge>;
  }
  if (status === "pending") {
    return <Badge className="bg-warning/10 text-warning border-warning/20">Pendente</Badge>;
  }
  return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Em atraso</Badge>;
}

const Finance = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Financeiro</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Visão consolidada de contas a receber, fluxos de caixa e indicadores.
          </p>
        </div>
      </div>

      {/* KPI row */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Receita mensal"
          value="€ 38.900"
          change="+10,5% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
        />
        <KpiCard
          title="Pagamentos pendentes"
          value="€ 6.450"
          change="14 faturas em aberto"
          changeType="neutral"
          icon={Clock}
        />
        <KpiCard
          title="Valor em atraso"
          value="€ 2.300"
          change="5 faturas vencidas"
          changeType="negative"
          icon={AlertTriangle}
        />
        <KpiCard
          title="Ticket médio"
          value="€ 420"
          change="Por serviço concluído"
          changeType="positive"
          icon={BarChart3}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Accounts receivable */}
        <div className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="typ-heading-m-medium text-foreground">Contas a receber</h2>
            <Button type="button" variant="outline" size="sm">
              Exportar (Excel)
            </Button>
          </div>

          <div className="rounded-xl border border-border bg-card shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="px-5 py-3 text-left font-medium">Cliente</th>
                    <th className="px-5 py-3 text-left font-medium">Serviço</th>
                    <th className="px-5 py-3 text-left font-medium">Valor</th>
                    <th className="px-5 py-3 text-left font-medium">Vencimento</th>
                    <th className="px-5 py-3 text-left font-medium">Estado</th>
                    <th className="px-5 py-3 text-left font-medium" />
                  </tr>
                </thead>
                <tbody>
                  {receivables.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-border last:border-0 transition-colors hover:bg-muted/30"
                    >
                      <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                        {item.client}
                      </td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{item.service}</td>
                      <td className="px-5 py-3.5 text-sm text-card-foreground">{item.amount}</td>
                      <td className="px-5 py-3.5 text-sm text-muted-foreground">{item.dueDate}</td>
                      <td className="px-5 py-3.5">{getReceivableStatusBadge(item.status)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <Button type="button" size="sm" variant="outline">
                          Registar pagamento
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Financial overview */}
        <Card className="rounded-xl border-border shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="typ-heading-m-medium">Resumo financeiro</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-0">
            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">Receita dos últimos 30 dias</p>
                <p className="typ-heading-m-medium text-card-foreground">€ 74.200</p>
              </div>
              <div className="space-y-1">
                <p className="typ-body-s-medium text-muted-foreground">Taxa de cobrança</p>
                <p className="typ-heading-m-medium text-success">93%</p>
              </div>
            </div>
            <FinanceChart />
          </CardContent>
        </Card>
      </div>

      {/* Expenses list */}
      <div className="mt-6 rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border px-5 py-4">
          <p className="typ-heading-m-medium text-card-foreground">Despesas operacionais</p>
          <p className="typ-body-s-regular text-muted-foreground">
            Controlo simplificado de despesas fixas e variáveis relacionadas ao escritório.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Despesa</th>
                <th className="px-5 py-3 text-left font-medium">Tipo</th>
                <th className="px-5 py-3 text-left font-medium">Valor mensal</th>
                <th className="px-5 py-3 text-left font-medium">Próximo vencimento</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                  Licenças de software
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Fixa</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">€ 320,00</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">01 Mar 2026</td>
              </tr>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                  Deslocações e vistorias
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Variável</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">€ 480,00</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Semanal</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Finance;

