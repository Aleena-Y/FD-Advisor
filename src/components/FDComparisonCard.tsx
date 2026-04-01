import { motion } from "framer-motion";
import { TrendingUp, Clock, Building2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface FDComparisonCardProps {
  bankName: string;
  rate: number;
  minDeposit: string;
  tenure: string;
  rating: number;
  isRecommended?: boolean;
  delay?: number;
}

const FDComparisonCard = ({
  bankName,
  rate,
  minDeposit,
  tenure,
  rating,
  isRecommended = false,
  delay = 0,
}: FDComparisonCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`glass-card rounded-xl p-6 relative overflow-hidden ${
        isRecommended ? "border-primary glow-effect" : ""
      }`}
    >
      {isRecommended && (
        <div className="absolute top-0 right-0">
          <Badge className="rounded-none rounded-bl-lg bg-primary text-primary-foreground">
            Recommended
          </Badge>
        </div>
      )}
      
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-secondary">
            <Building2 className="w-5 h-5 text-foreground" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{bankName}</h3>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < rating ? "text-accent fill-accent" : "text-muted"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Interest Rate</p>
            <div className="flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-success" />
              <span className="text-xl font-bold text-success font-mono">{rate}%</span>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">Tenure</p>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-lg font-semibold text-foreground">{tenure}</span>
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Min. Deposit</p>
              <p className="font-semibold text-foreground font-mono">{minDeposit}</p>
            </div>
            <Button 
              variant={isRecommended ? "default" : "secondary"}
              size="sm"
              className="transition-all hover:scale-105"
            >
              View Details
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FDComparisonCard;
