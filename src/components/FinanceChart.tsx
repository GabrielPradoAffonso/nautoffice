import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", revenue: 28500, pending: 4200 },
  { month: "Fev", revenue: 31200, pending: 3800 },
  { month: "Mar", revenue: 29800, pending: 5200 },
  { month: "Abr", revenue: 33400, pending: 4100 },
  { month: "Mai", revenue: 35200, pending: 3900 },
  { month: "Jun", revenue: 36100, pending: 3600 },
];

export function FinanceChart() {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(0 0% 89%)" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: "hsl(0 0% 40%)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 12, fill: "hsl(0 0% 40%)" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `€${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(0 0% 100%)",
              border: "1px solid hsl(0 0% 89%)",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            formatter={(value: number, name: string) => [
              `€${value.toLocaleString()}`,
              name === "revenue" ? "Receita" : "Pendente",
            ]}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="hsl(var(--chart-1))"
            strokeWidth={2}
            dot={{ r: 3, fill: "hsl(var(--chart-1))" }}
            activeDot={{ r: 5 }}
          />
          <Line
            type="monotone"
            dataKey="pending"
            stroke="hsl(var(--chart-3))"
            strokeWidth={2}
            dot={{ r: 3, fill: "hsl(var(--chart-3))" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

