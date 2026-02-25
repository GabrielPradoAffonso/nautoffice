import { DashboardLayout } from "@/components/DashboardLayout";
import { KpiCard } from "@/components/KpiCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { RecentProcesses } from "@/components/RecentProcesses";
import { ProcessStatusOverview } from "@/components/ProcessStatusOverview";
import { AlertsSection } from "@/components/AlertsSection";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Users, ClipboardList, AlertTriangle, DollarSign } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="typ-heading-l text-foreground">Painel</h1>
          <p className="typ-body-l-regular text-muted-foreground">
            Bem-vindo de volta. Aqui está o resumo do seu escritório.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button type="button" className="shrink-0">
              Adicionar processo
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="typ-heading-m-medium">Adicionar novo processo</DialogTitle>
              <DialogDescription className="typ-body-l-regular">
                Preencha os dados básicos do processo. Você poderá ajustar detalhes depois.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="process-title" className="typ-body-s-medium">
                  Título do processo
                </Label>
                <Input id="process-title" placeholder="Ex.: Renovação de inscrição de embarcação" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="process-client" className="typ-body-s-medium">
                  Cliente
                </Label>
                <Input id="process-client" placeholder="Nome do cliente ou empresa" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="process-notes" className="typ-body-s-medium">
                  Observações internas
                </Label>
                <Textarea
                  id="process-notes"
                  placeholder="Adicione detalhes relevantes para a equipe (opcional)"
                  className="typ-body-s-regular"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">
                  Cancelar
                </Button>
              </DialogClose>
              <DialogClose asChild>
                <Button type="button">Salvar processo</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* KPI Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total de Clientes"
          value="348"
          change="+12 este mês"
          changeType="positive"
          icon={Users}
        />
        <KpiCard
          title="Processos Ativos"
          value="42"
          change="6 iniciados hoje"
          changeType="neutral"
          icon={ClipboardList}
        />
        <KpiCard
          title="Tarefas Atrasadas"
          value="3"
          change="-2 desde a semana passada"
          changeType="positive"
          icon={AlertTriangle}
        />
        <KpiCard
          title="Receita Mensal"
          value="€38.900"
          change="+10,5% vs mês anterior"
          changeType="positive"
          icon={DollarSign}
        />
      </div>

      {/* Charts row */}
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart />
        </div>
        <ProcessStatusOverview />
      </div>

      {/* Alerts */}
      <div className="mb-6">
        <AlertsSection />
      </div>

      {/* Table */}
      <RecentProcesses />
    </DashboardLayout>
  );
};

export default Index;
