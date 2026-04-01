import { motion } from "framer-motion";
import { useMemo } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface BankRate {
  name: string;
  rate: number;
  color: string;
}

interface ProjectionAreaChartProps {
  principal: number;
  tenure: number;
  bankRates: BankRate[];
  compounding: "quarterly" | "monthly";
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border">
        <p className="text-sm font-medium text-foreground mb-2">Month {label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">{entry.name}</span>
            <span className="font-mono font-medium" style={{ color: entry.color }}>
              ₹{(entry.value / 100000).toFixed(2)}L
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const ProjectionAreaChart = ({ principal, tenure, bankRates, compounding }: ProjectionAreaChartProps) => {
  const projectionData = useMemo(() => {
    const data = [];
    const n = compounding === "quarterly" ? 4 : 12;
    const topBanks = bankRates.slice(0, 4);

    for (let month = 0; month <= tenure; month += Math.max(1, Math.floor(tenure / 12))) {
      const point: any = { month };
      const t = month / 12;

      topBanks.forEach((bank) => {
        const rate = bank.rate / 100;
        const amount = principal * Math.pow(1 + rate / n, n * t);
        point[bank.name] = Math.round(amount);
      });

      data.push(point);
    }

    // Ensure we include the final month
    if (data[data.length - 1].month !== tenure) {
      const point: any = { month: tenure };
      const t = tenure / 12;
      topBanks.forEach((bank) => {
        const rate = bank.rate / 100;
        const amount = principal * Math.pow(1 + rate / n, n * t);
        point[bank.name] = Math.round(amount);
      });
      data.push(point);
    }

    return data;
  }, [principal, tenure, bankRates, compounding]);

  const topBanks = bankRates.slice(0, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="chart-container"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Growth Projection</h3>
        <p className="text-sm text-muted-foreground">Track how your investment grows over time</p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={projectionData}>
          <defs>
            {topBanks.map((bank) => (
              <linearGradient key={bank.name} id={`gradient-${bank.name.replace(/\s/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={bank.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={bank.color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
          <XAxis
            dataKey="month"
            stroke="hsl(215, 20%, 55%)"
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `${value}m`}
          />
          <YAxis
            stroke="hsl(215, 20%, 55%)"
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
          />
          <Tooltip content={<CustomTooltip />} />
          {topBanks.map((bank) => (
            <Area
              key={bank.name}
              type="monotone"
              dataKey={bank.name}
              stroke={bank.color}
              fillOpacity={1}
              fill={`url(#gradient-${bank.name.replace(/\s/g, "")})`}
              strokeWidth={2}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap justify-center gap-6 mt-4">
        {topBanks.map((bank) => (
          <div key={bank.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: bank.color }} />
            <span className="text-sm text-muted-foreground">{bank.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ProjectionAreaChart;
