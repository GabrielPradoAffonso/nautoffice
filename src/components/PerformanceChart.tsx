import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", revenue: 18500 },
  { month: "Fev", revenue: 22300 },
  { month: "Mar", revenue: 19800 },
  { month: "Abr", revenue: 25100 },
  { month: "Mai", revenue: 28400 },
  { month: "Jun", revenue: 24700 },
  { month: "Jul", revenue: 31200 },
  { month: "Ago", revenue: 29800 },
  { month: "Set", revenue: 33500 },
  { month: "Out", revenue: 30100 },
  { month: "Nov", revenue: 35200 },
  { month: "Dez", revenue: 38900 },
];

export function PerformanceChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-card-foreground">Desempenho Mensal</h3>
        <p className="text-xs text-muted-foreground">Visão geral da receita em 2026</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 20% 90%)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "hsl(215 12% 50%)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "hsl(215 12% 50%)" }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0 0% 100%)",
                border: "1px solid hsl(214 20% 90%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`€${value.toLocaleString()}`, "Receita"]}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="hsl(215 50% 23%)"
              strokeWidth={2}
              dot={{ r: 3, fill: "hsl(215 50% 23%)" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
