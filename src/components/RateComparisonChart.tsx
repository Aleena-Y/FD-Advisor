import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", "HDFC Bank": 7.1, "SBI": 6.8, "ICICI": 7.0, "Axis": 6.9 },
  { month: "Feb", "HDFC Bank": 7.2, "SBI": 6.9, "ICICI": 7.1, "Axis": 7.0 },
  { month: "Mar", "HDFC Bank": 7.25, "SBI": 7.0, "ICICI": 7.15, "Axis": 7.05 },
  { month: "Apr", "HDFC Bank": 7.3, "SBI": 7.1, "ICICI": 7.2, "Axis": 7.1 },
  { month: "May", "HDFC Bank": 7.35, "SBI": 7.15, "ICICI": 7.25, "Axis": 7.15 },
  { month: "Jun", "HDFC Bank": 7.4, "SBI": 7.2, "ICICI": 7.3, "Axis": 7.2 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg p-3 border border-border">
        <p className="text-sm font-medium text-foreground mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 text-sm">
            <span className="text-muted-foreground">{entry.name}</span>
            <span className="font-mono font-medium" style={{ color: entry.color }}>
              {entry.value}%
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const RateComparisonChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="chart-container"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Interest Rate Trends</h3>
        <p className="text-sm text-muted-foreground">6-month comparison across major banks</p>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorHDFC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(152, 55%, 50%)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(152, 55%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorSBI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(190, 70%, 50%)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(190, 70%, 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorICICI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(170, 50%, 45%)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(170, 50%, 45%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorAxis" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(200, 60%, 55%)" stopOpacity={0.4} />
              <stop offset="95%" stopColor="hsl(200, 60%, 55%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
          <XAxis 
            dataKey="month" 
            stroke="hsl(215, 20%, 55%)" 
            fontSize={12}
            tickLine={false}
          />
          <YAxis 
            stroke="hsl(215, 20%, 55%)" 
            fontSize={12}
            tickLine={false}
            domain={[6.5, 7.5]}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="HDFC Bank"
            stroke="hsl(152, 55%, 50%)"
            fillOpacity={1}
            fill="url(#colorHDFC)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="SBI"
            stroke="hsl(190, 70%, 50%)"
            fillOpacity={1}
            fill="url(#colorSBI)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="ICICI"
            stroke="hsl(170, 50%, 45%)"
            fillOpacity={1}
            fill="url(#colorICICI)"
            strokeWidth={2}
          />
          <Area
            type="monotone"
            dataKey="Axis"
            stroke="hsl(200, 60%, 55%)"
            fillOpacity={1}
            fill="url(#colorAxis)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="flex flex-wrap justify-center gap-6 mt-4">
        {[
          { name: "HDFC Bank", color: "hsl(152, 55%, 50%)" },
          { name: "SBI", color: "hsl(190, 70%, 50%)" },
          { name: "ICICI", color: "hsl(170, 50%, 45%)" },
          { name: "Axis", color: "hsl(200, 60%, 55%)" },
        ].map((bank) => (
          <div key={bank.name} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: bank.color }}
            />
            <span className="text-sm text-muted-foreground">{bank.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default RateComparisonChart;
