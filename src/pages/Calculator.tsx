import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Landmark, IndianRupee, Calendar, Calculator as CalculatorIcon, MessageSquare, Send, Loader2 } from "lucide-react";
import CalculatorChart from "@/components/CalculatorChart";
import BankComparisonTable from "@/components/BankComparisonTable";
import ProjectionAreaChart from "@/components/ProjectionAreaChart";

interface BankRate {
  name: string;
  rate: number;
  color: string;
}

const API_BASE_URL = "http://localhost:5000/api";

const CalculatorPage = () => {
  const [principal, setPrincipal] = useState(500000);
  const [tenure, setTenure] = useState(24);
  const [compounding, setCompounding] = useState<"quarterly" | "monthly">("quarterly");
  const [bankRates, setBankRates] = useState<BankRate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [chatQuestion, setChatQuestion] = useState("");
  const [chatResponse, setChatResponse] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [showChat, setShowChat] = useState(false);

  // Fetch FD rates from backend
  useEffect(() => {
    const fetchFDRates = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${API_BASE_URL}/fd-rates`);
        if (!response.ok) throw new Error("Failed to fetch FD rates");
        const data = await response.json();
        setBankRates(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching FD rates:", err);
        setError("Failed to load live rates. Using cached data.");
        // Fallback data
        setBankRates([
          { name: "HDFC Bank", rate: 7.4, color: "hsl(152, 55%, 50%)" },
          { name: "SBI", rate: 7.1, color: "hsl(190, 70%, 50%)" },
          { name: "ICICI Bank", rate: 7.25, color: "hsl(170, 50%, 45%)" },
          { name: "Axis Bank", rate: 7.15, color: "hsl(200, 60%, 55%)" },
          { name: "Kotak", rate: 7.35, color: "hsl(160, 55%, 48%)" },
          { name: "Yes Bank", rate: 7.5, color: "hsl(145, 60%, 45%)" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFDRates();
  }, []);

  // AI Chat handler
  const handleAskAI = async () => {
    if (!chatQuestion.trim()) return;

    setChatLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/ask`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          question: chatQuestion,
          principal: principal,
          tenure: tenure,
          compounding: compounding
        }),
      });
      
      if (!response.ok) throw new Error("Failed to get AI response");
      
      const data = await response.json();
      setChatResponse(data.reply);
      setChatQuestion(""); // Clear input after sending
    } catch (err) {
      console.error("Error asking AI:", err);
      setChatResponse("⚠️ Cannot connect to AI advisor. Make sure:\n1. Backend is running (python app.py)\n2. Ollama is running (ollama serve)\n3. Check http://localhost:5000/api/health");
    } finally {
      setChatLoading(false);
    }
  };

  const calculations = useMemo(() => {
    if (!bankRates.length) return [];
    return bankRates.map((bank) => {
      const rate = bank.rate / 100;
      const n = compounding === "quarterly" ? 4 : 12;
      const t = tenure / 12;
      const maturityAmount = principal * Math.pow(1 + rate / n, n * t);
      const interest = maturityAmount - principal;
      const effectiveRate = (Math.pow(1 + rate / n, n) - 1) * 100;

      return {
        ...bank,
        maturityAmount: Math.round(maturityAmount),
        interest: Math.round(interest),
        effectiveRate: effectiveRate.toFixed(2),
      };
    });
  }, [principal, tenure, compounding, bankRates]);

  const bestBank = calculations.length > 0 
    ? calculations.reduce((prev, current) =>
        prev.maturityAmount > current.maturityAmount ? prev : current
      )
    : null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-6 py-8">
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
              <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Loading live FD rates...</p>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-primary/10">
              <CalculatorIcon className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">FD Calculator</h1>
          </div>
          <p className="text-muted-foreground">
            Compare returns across multiple banks and find the best FD for your investment
          </p>
        </motion.div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400"
          >
            <p className="text-sm">{error}</p>
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <Card className="glass-card sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <IndianRupee className="w-5 h-5 text-primary" />
                  Investment Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Principal Amount */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="principal" className="text-sm text-muted-foreground">
                      Deposit Amount
                    </Label>
                    <span className="text-sm font-mono text-primary">
                      {formatCurrency(principal)}
                    </span>
                  </div>
                  <Input
                    id="principal"
                    type="number"
                    value={principal}
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    className="bg-secondary/50 border-border font-mono"
                  />
                  <Slider
                    value={[principal]}
                    onValueChange={(value) => setPrincipal(value[0])}
                    min={10000}
                    max={10000000}
                    step={10000}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>₹10K</span>
                    <span>₹1Cr</span>
                  </div>
                </div>

                {/* Tenure */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="tenure" className="text-sm text-muted-foreground">
                      Tenure (Months)
                    </Label>
                    <span className="text-sm font-mono text-primary">
                      {tenure} months ({(tenure / 12).toFixed(1)} years)
                    </span>
                  </div>
                  <Slider
                    value={[tenure]}
                    onValueChange={(value) => setTenure(value[0])}
                    min={6}
                    max={120}
                    step={6}
                    className="py-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>6 months</span>
                    <span>10 years</span>
                  </div>
                </div>

                {/* Compounding */}
                <div className="space-y-3">
                  <Label className="text-sm text-muted-foreground">Compounding Frequency</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {["quarterly", "monthly"].map((type) => (
                      <button
                        key={type}
                        onClick={() => setCompounding(type as "quarterly" | "monthly")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                          compounding === type
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Best Return Highlight */}
                {bestBank && (
                  <div className="p-4 rounded-lg bg-primary/10 border border-primary/20">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium text-primary">Best Return</span>
                    </div>
                    <p className="text-lg font-semibold text-foreground">{bestBank.name}</p>
                    <p className="text-2xl font-bold font-mono text-primary">
                      {formatCurrency(bestBank.maturityAmount)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      Interest: {formatCurrency(bestBank.interest)} @ {bestBank.rate}%
                    </p>
                  </div>
                )}

                {/* AI Chat Button */}
                <Button
                  onClick={() => setShowChat(!showChat)}
                  className="w-full"
                  variant="outline"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  {showChat ? "Hide" : "Ask"} AI Advisor
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Charts Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Principal", value: formatCurrency(principal), icon: IndianRupee },
                { label: "Tenure", value: `${tenure} months`, icon: Calendar },
                { label: "Max Interest", value: bestBank ? formatCurrency(bestBank.interest) : "--", icon: TrendingUp },
                { label: "Best Rate", value: bestBank ? `${bestBank.rate}%` : "--", icon: Landmark },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  className="glass-card p-4 rounded-xl"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <stat.icon className="w-4 h-4 text-primary" />
                    <span className="text-xs text-muted-foreground">{stat.label}</span>
                  </div>
                  <p className="text-lg font-semibold font-mono text-foreground">{stat.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Bar Chart Comparison */}
            <CalculatorChart calculations={calculations} formatCurrency={formatCurrency} />

            {/* Projection Chart */}
            <ProjectionAreaChart
              principal={principal}
              tenure={tenure}
              bankRates={bankRates}
              compounding={compounding}
            />

            {/* Comparison Table */}
            <BankComparisonTable calculations={calculations} formatCurrency={formatCurrency} />

            {/* AI Chat Interface */}
            {showChat && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <MessageSquare className="w-5 h-5 text-primary" />
                      AI Financial Advisor
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="chat-question">Ask me anything about FD investments</Label>
                      <div className="flex gap-2">
                        <Input
                          id="chat-question"
                          value={chatQuestion}
                          onChange={(e) => setChatQuestion(e.target.value)}
                          placeholder="e.g., Which bank should I choose for 5 years?"
                          onKeyDown={(e) => e.key === "Enter" && handleAskAI()}
                          className="bg-secondary/50 border-border"
                        />
                        <Button 
                          onClick={handleAskAI} 
                          disabled={chatLoading || !chatQuestion.trim()}
                          size="icon"
                        >
                          {chatLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </div>

                    {chatResponse && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-lg bg-primary/5 border border-primary/20"
                      >
                        <p className="text-sm font-medium text-primary mb-2">AI Recommendation:</p>
                        <p className="text-sm text-foreground whitespace-pre-wrap">{chatResponse}</p>
                      </motion.div>
                    )}

                    {chatLoading && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-sm">Analyzing your question...</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default CalculatorPage;
