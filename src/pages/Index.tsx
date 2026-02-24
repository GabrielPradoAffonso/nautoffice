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
        <h1 className="text-xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">Welcome back. Here's your office overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          title="Total Clients"
          value="348"
          change="+12 this month"
          changeType="positive"
          icon={Users}
        />
        <KpiCard
          title="Active Processes"
          value="42"
          change="6 started today"
          changeType="neutral"
          icon={ClipboardList}
        />
        <KpiCard
          title="Overdue Tasks"
          value="3"
          change="-2 from last week"
          changeType="positive"
          icon={AlertTriangle}
        />
        <KpiCard
          title="Monthly Revenue"
          value="€38,900"
          change="+10.5% vs last month"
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
