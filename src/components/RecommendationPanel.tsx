import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Shield, TrendingUp, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const RecommendationPanel = () => {
  const recommendations = [
    {
      icon: TrendingUp,
      title: "Maximize Returns",
      description: "Based on your ₹50L corpus, we recommend splitting across 1-year and 3-year FDs for optimal returns.",
      action: "View Strategy",
    },
    {
      icon: Shield,
      title: "Risk Diversification",
      description: "Diversify across 3-4 banks with AAA ratings to minimize concentration risk.",
      action: "See Banks",
    },
    {
      icon: Clock,
      title: "Ladder Strategy",
      description: "Implement a laddering strategy with quarterly maturity for liquidity management.",
      action: "Apply Ladder",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="glass-card rounded-xl p-6 border-primary/20"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">AI Recommendations</h3>
          <p className="text-sm text-muted-foreground">Personalized strategies for your portfolio</p>
        </div>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <motion.div
            key={rec.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
            className="p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <rec.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-1">{rec.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80">
                  {rec.action}
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecommendationPanel;
