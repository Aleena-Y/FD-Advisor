import { motion } from "framer-motion";
import { TrendingUp, Award, ArrowUpRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface BankCalculation {
  name: string;
  rate: number;
  color: string;
  maturityAmount: number;
  interest: number;
  effectiveRate: string;
}

interface BankComparisonTableProps {
  calculations: BankCalculation[];
  formatCurrency: (value: number) => string;
}

const BankComparisonTable = ({ calculations, formatCurrency }: BankComparisonTableProps) => {
  const sortedCalcs = [...calculations].sort((a, b) => b.maturityAmount - a.maturityAmount);
  const highestReturn = sortedCalcs[0]?.maturityAmount || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="chart-container overflow-hidden"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground">Detailed Comparison</h3>
        <p className="text-sm text-muted-foreground">All banks ranked by returns</p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="text-muted-foreground">Rank</TableHead>
              <TableHead className="text-muted-foreground">Bank</TableHead>
              <TableHead className="text-muted-foreground text-right">Interest Rate</TableHead>
              <TableHead className="text-muted-foreground text-right">Effective Rate</TableHead>
              <TableHead className="text-muted-foreground text-right">Interest Earned</TableHead>
              <TableHead className="text-muted-foreground text-right">Maturity Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedCalcs.map((calc, index) => (
              <motion.tr
                key={calc.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                className={`border-border ${
                  index === 0 ? "bg-primary/5" : "hover:bg-secondary/30"
                }`}
              >
                <TableCell className="font-medium">
                  {index === 0 ? (
                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-primary" />
                      <span className="text-primary font-semibold">1st</span>
                    </div>
                  ) : (
                    <span className="text-muted-foreground">{index + 1}</span>
                  )}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: calc.color }}
                    />
                    <span className="font-medium text-foreground">{calc.name}</span>
                    {index === 0 && (
                      <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 text-xs">
                        Best
                      </Badge>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono">
                  <div className="flex items-center justify-end gap-1">
                    {calc.rate}%
                    {index === 0 && <ArrowUpRight className="w-3 h-3 text-primary" />}
                  </div>
                </TableCell>
                <TableCell className="text-right font-mono text-muted-foreground">
                  {calc.effectiveRate}%
                </TableCell>
                <TableCell className="text-right font-mono text-accent">
                  {formatCurrency(calc.interest)}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex flex-col items-end">
                    <span className="font-mono font-semibold text-foreground">
                      {formatCurrency(calc.maturityAmount)}
                    </span>
                    {index !== 0 && (
                      <span className="text-xs text-destructive font-mono">
                        -{formatCurrency(highestReturn - calc.maturityAmount)}
                      </span>
                    )}
                  </div>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="mt-4 p-4 rounded-lg bg-secondary/30 border border-border/50">
        <div className="flex items-start gap-3">
          <TrendingUp className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">Pro Tip</p>
            <p className="text-sm text-muted-foreground mt-1">
              The effective rate accounts for compounding and represents the true annual return on your investment.
              Higher effective rates mean better returns even if the nominal rates are similar.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BankComparisonTable;
