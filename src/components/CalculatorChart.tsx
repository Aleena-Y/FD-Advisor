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

interface BankCalculation {
  name: string;
  rate: number;
  color: string;
  maturityAmount: number;
  interest: number;
  effectiveRate: string;
}

interface CalculatorChartProps {
  calculations: BankCalculation[];
  formatCurrency: (value: number) => string;
}

const CustomTooltip = ({ active, payload, formatCurrency }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className="glass-card rounded-lg p-4 border border-border min-w-[200px]">
        <p className="text-sm font-semibold text-foreground mb-2">{data.name}</p>
        <div className="space-y-1">
          <div className="flex justify-between gap-4">
            <span className="text-sm text-muted-foreground">Maturity</span>
            <span className="text-sm font-mono text-primary">{formatCurrency(data.maturityAmount)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-sm text-muted-foreground">Interest</span>
            <span className="text-sm font-mono text-accent">{formatCurrency(data.interest)}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-sm text-muted-foreground">Rate</span>
            <span className="text-sm font-mono">{data.rate}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

const CalculatorChart = ({ calculations, formatCurrency }: CalculatorChartProps) => {
  const chartData = calculations.map((calc) => ({
    ...calc,
    principal: calc.maturityAmount - calc.interest,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="chart-container"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Bank-wise Returns</h3>
        <p className="text-sm text-muted-foreground">Compare maturity amounts across different banks</p>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 30 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" horizontal={true} vertical={false} />
          <XAxis
            type="number"
            stroke="hsl(215, 20%, 55%)"
            fontSize={12}
            tickFormatter={(value) => `₹${(value / 100000).toFixed(1)}L`}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            stroke="hsl(215, 20%, 55%)"
            fontSize={12}
            tickLine={false}
            width={80}
          />
          <Tooltip content={<CustomTooltip formatCurrency={formatCurrency} />} />
          <Bar dataKey="maturityAmount" radius={[0, 6, 6, 0]} barSize={28}>
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {calculations.slice(0, 4).map((bank) => (
          <div key={bank.name} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: bank.color }} />
            <span className="text-sm text-muted-foreground">{bank.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default CalculatorChart;
