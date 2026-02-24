import { DashboardLayout } from "@/components/DashboardLayout";
import { KpiCard } from "@/components/KpiCard";
import { PerformanceChart } from "@/components/PerformanceChart";
import { RecentProcesses } from "@/components/RecentProcesses";
import { ProcessStatusOverview } from "@/components/ProcessStatusOverview";
import { Users, ClipboardList, AlertTriangle, DollarSign } from "lucide-react";

const Index = () => {
  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Painel</h1>
        <p className="text-sm text-muted-foreground">Bem-vindo de volta. Aqui está o resumo do seu escritório.</p>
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

      {/* Table */}
      <RecentProcesses />
    </DashboardLayout>
  );
};

export default Index;
