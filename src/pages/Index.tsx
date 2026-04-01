import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import MetricCard from "@/components/MetricCard";
import FDComparisonCard from "@/components/FDComparisonCard";
import RateComparisonChart from "@/components/RateComparisonChart";
import MaturityDistributionChart from "@/components/MaturityDistributionChart";
import PortfolioDonutChart from "@/components/PortfolioDonutChart";
import RecommendationPanel from "@/components/RecommendationPanel";
import { 
  Wallet, 
  TrendingUp, 
  Building2, 
  Calendar,
  ArrowUpRight 
} from "lucide-react";
import { motion } from "framer-motion";

const fdData = [
  {
    bankName: "HDFC Bank",
    rate: 7.40,
    minDeposit: "₹1,00,000",
    tenure: "1 Year",
    rating: 5,
    isRecommended: true,
  },
  {
    bankName: "State Bank of India",
    rate: 7.20,
    minDeposit: "₹50,000",
    tenure: "1 Year",
    rating: 5,
    isRecommended: false,
  },
  {
    bankName: "ICICI Bank",
    rate: 7.30,
    minDeposit: "₹75,000",
    tenure: "1 Year",
    rating: 4,
    isRecommended: false,
  },
  {
    bankName: "Axis Bank",
    rate: 7.20,
    minDeposit: "₹50,000",
    tenure: "1 Year",
    rating: 4,
    isRecommended: false,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <FeaturesSection />

        {/* Metrics Section */}
        <section className="py-16 border-t border-border/50">
          <div className="container mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold text-foreground">Portfolio Overview</h2>
              <p className="text-muted-foreground">Real-time metrics for your corporate FD portfolio</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Total Invested"
                value="₹50,00,000"
                change="+₹5L this quarter"
                changeType="positive"
                icon={Wallet}
                delay={0.1}
              />
              <MetricCard
                title="Weighted Avg. Rate"
                value="7.35%"
                change="+0.15% vs last month"
                changeType="positive"
                icon={TrendingUp}
                delay={0.2}
              />
              <MetricCard
                title="Active FDs"
                value="12"
                change="Across 4 banks"
                changeType="neutral"
                icon={Building2}
                delay={0.3}
              />
              <MetricCard
                title="Next Maturity"
                value="15 Days"
                change="₹8.5L maturing"
                changeType="neutral"
                icon={Calendar}
                delay={0.4}
              />
            </div>
          </div>
        </section>

        {/* Charts Section */}
        <section className="py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RateComparisonChart />
              <MaturityDistributionChart />
            </div>
          </div>
        </section>

        {/* FD Comparison & Recommendations */}
        <section className="py-16 border-t border-border/50">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* FD Comparison Cards */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="flex items-center justify-between mb-6"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-foreground">Top FD Rates</h2>
                    <p className="text-muted-foreground">Best rates for 1-year corporate deposits</p>
                  </div>
                  <motion.a
                    href="#"
                    className="flex items-center gap-1 text-primary hover:text-primary/80 transition-colors text-sm font-medium"
                    whileHover={{ x: 5 }}
                  >
                    View All
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.a>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {fdData.map((fd, index) => (
                    <FDComparisonCard
                      key={fd.bankName}
                      {...fd}
                      delay={0.1 * index}
                    />
                  ))}
                </div>
              </div>

              {/* Portfolio & Recommendations */}
              <div className="space-y-6">
                <PortfolioDonutChart />
                <RecommendationPanel />
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 border-t border-border/50 bg-card/30">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <p>© 2025 FD Advisor. Enterprise Fixed Deposit Platform.</p>
              <div className="flex items-center gap-6">
                <a href="#" className="hover:text-foreground transition-colors">Terms</a>
                <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
                <a href="#" className="hover:text-foreground transition-colors">Support</a>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;
