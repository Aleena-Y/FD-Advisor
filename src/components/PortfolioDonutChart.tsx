import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "HDFC Bank", value: 35, amount: "₹17.5L" },
  { name: "SBI", value: 25, amount: "₹12.5L" },
  { name: "ICICI", value: 20, amount: "₹10L" },
  { name: "Axis Bank", value: 12, amount: "₹6L" },
  { name: "Others", value: 8, amount: "₹4L" },
];

const COLORS = [
  "hsl(152, 55%, 50%)",
  "hsl(170, 50%, 45%)",
  "hsl(190, 70%, 50%)",
  "hsl(200, 60%, 55%)",
  "hsl(215, 25%, 40%)",
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border">
        <p className="text-sm font-medium text-foreground">{payload[0].name}</p>
        <p className="text-sm text-muted-foreground">
          {payload[0].value}% • {payload[0].payload.amount}
        </p>
      </div>
    );
  }
  return null;
};

const PortfolioDonutChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="chart-container"
    >
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Portfolio Distribution</h3>
        <p className="text-sm text-muted-foreground">Allocation across banks</p>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative">
          <ResponsiveContainer width={180} height={180}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold text-foreground font-mono">₹50L</p>
              <p className="text-xs text-muted-foreground">Total</p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-2">
          {data.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index] }}
                />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
              <span className="text-sm font-medium text-foreground font-mono">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default PortfolioDonutChart;
