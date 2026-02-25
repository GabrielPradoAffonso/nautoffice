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

const Reports = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Relatórios</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Extração de relatórios operacionais e financeiros para acompanhamento estratégico.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline">
            Exportar Excel
          </Button>
          <Button type="button">Exportar PDF</Button>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-5 rounded-xl border border-border bg-card p-4 shadow-sm">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Período inicial</span>
            <Input type="date" className="h-9 typ-body-s-regular" />
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Período final</span>
            <Input type="date" className="h-9 typ-body-s-regular" />
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Serviço</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue placeholder="Todos os serviços" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="registry">Registos e renovação</SelectItem>
                <SelectItem value="inspection">Inspeções</SelectItem>
                <SelectItem value="insurance">Seguros</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1">
            <span className="typ-body-s-medium text-muted-foreground">Módulo</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-9 typ-body-s-regular">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="operations">Operacional</SelectItem>
                <SelectItem value="finance">Financeiro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border px-5 py-4">
          <p className="typ-heading-m-medium text-card-foreground">Resumo de serviços</p>
          <p className="typ-body-s-regular text-muted-foreground">
            Estrutura limpa para análise de volumes, prazos e desempenho por serviço.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="px-5 py-3 text-left font-medium">Serviço</th>
                <th className="px-5 py-3 text-left font-medium">Quantidade</th>
                <th className="px-5 py-3 text-left font-medium">Tempo médio (dias)</th>
                <th className="px-5 py-3 text-left font-medium">Percentual concluído no prazo</th>
                <th className="px-5 py-3 text-left font-medium">Receita gerada</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">
                  Registos e renovação
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">38</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">7,2</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">91%</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">€ 18.400</td>
              </tr>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">Inspeções</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">24</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">5,8</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">88%</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">€ 9.600</td>
              </tr>
              <tr className="border-b border-border last:border-0 transition-colors hover:bg-muted/30">
                <td className="px-5 py-3.5 text-sm font-medium text-card-foreground">Seguros</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">19</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">4,3</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">95%</td>
                <td className="px-5 py-3.5 text-sm text-card-foreground">€ 7.200</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reports;

