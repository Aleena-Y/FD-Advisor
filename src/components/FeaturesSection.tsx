import { motion } from "framer-motion";
import growthChart from "@/assets/growth-chart-3d.png";
import secureVault from "@/assets/secure-vault.png";

const features = [
  {
    title: "Maximize Returns",
    description: "AI-powered analysis identifies the highest-yielding FDs across 50+ banks in real-time.",
    image: growthChart,
  },
  {
    title: "Bank-Grade Security",
    description: "Enterprise-level encryption and compliance with RBI guidelines for all transactions.",
    image: secureVault,
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose <span className="text-gradient">FD Advisor</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Built for enterprises that demand the best returns with uncompromising security
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card rounded-2xl p-8 group hover:border-primary/30 transition-all duration-500"
            >
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative w-40 h-40 flex-shrink-0">
                  <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl group-hover:bg-primary/20 transition-colors" />
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="relative w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
