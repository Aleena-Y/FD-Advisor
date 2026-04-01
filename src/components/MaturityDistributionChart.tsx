import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { tenure: "7 Days", avgRate: 4.5, deposits: 12 },
  { tenure: "1 Month", avgRate: 5.2, deposits: 28 },
  { tenure: "3 Months", avgRate: 5.8, deposits: 45 },
  { tenure: "6 Months", avgRate: 6.4, deposits: 67 },
  { tenure: "1 Year", avgRate: 7.1, deposits: 120 },
  { tenure: "2 Years", avgRate: 7.3, deposits: 85 },
  { tenure: "3 Years", avgRate: 7.5, deposits: 52 },
  { tenure: "5 Years", avgRate: 7.6, deposits: 38 },
];

const colors = [
  "hsl(152, 55%, 40%)",
  "hsl(152, 55%, 45%)",
  "hsl(152, 55%, 50%)",
  "hsl(152, 55%, 55%)",
  "hsl(170, 50%, 45%)",
  "hsl(170, 50%, 50%)",
  "hsl(190, 60%, 50%)",
  "hsl(200, 60%, 55%)",
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        <div className="space-y-1">
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Avg Rate:</span>
            <span className="font-mono font-medium text-primary">
              {payload[0]?.value}%
            </span>
          </div>
          <div className="flex justify-between gap-4 text-sm">
            <span className="text-muted-foreground">Active FDs:</span>
            <span className="font-mono font-medium text-chart-2">
              {data.find((d) => d.tenure === label)?.deposits}
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const MaturityDistributionChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="chart-container"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Rate by Tenure</h3>
        <p className="text-sm text-muted-foreground">Average FD rates across different tenures</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barCategoryGap="20%">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" vertical={false} />
          <XAxis
            dataKey="tenure"
            stroke="hsl(215, 20%, 55%)"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="hsl(215, 20%, 55%)"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            domain={[0, 8]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(222, 35%, 15%)' }} />
          <Bar dataKey="avgRate" radius={[6, 6, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default MaturityDistributionChart;
