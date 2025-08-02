import { Button } from "@/components/ui/button";
import { ArrowUpRight, BarChart3, TrendingUp, Zap, Shield, Globe2, Sparkles } from "lucide-react";

const TradingSection = () => {
  const tradingFeatures = [
    {
      icon: BarChart3,
      title: "Trade Instantly",
      description: "Execute lightning-fast trades with our advanced matching engine. Real-time market data and professional-grade tools at your fingertips.",
      gradient: "from-crypto-primary to-crypto-secondary"
    },
    {
      icon: TrendingUp,
      title: "Trade Instantly", 
      description: "Advanced portfolio management with automated rebalancing, risk assessment, and performance analytics for optimal returns.",
      gradient: "from-crypto-secondary to-crypto-accent"
    },
    {
      icon: Zap,
      title: "Trade Instantly",
      description: "High-frequency trading capabilities with microsecond execution speeds and minimal slippage for professional traders.",
      gradient: "from-crypto-accent to-crypto-primary"
    },
    {
      icon: Shield,
      title: "Trade Instantly",
      description: "Enterprise-grade security with cold storage, multi-signature wallets, and insurance coverage for your digital assets.",
      gradient: "from-crypto-primary to-crypto-secondary"
    }
  ];

  return (
    <section id="products" className="py-24 bg-crypto-darker">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
            What You Can Do
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              With HEIROQLF
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover powerful trading tools and features designed to give you the edge in cryptocurrency markets across Africa.
          </p>
        </div>

        {/* Trading Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {tradingFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div 
                key={index}
                className="group relative bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-500 hover:shadow-crypto overflow-hidden"
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="text-white" size={32} />
                    </div>
                    <div className="flex items-center text-crypto-primary font-bold text-sm">
                      01
                      <Sparkles className="ml-1" size={16} />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-crypto-primary transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  
                  <Button 
                    variant="crypto-ghost" 
                    className="group-hover:bg-crypto-primary/10 transition-all duration-300"
                  >
                    Learn More
                    <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={16} />
                  </Button>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-32 h-32 bg-crypto-primary/5 rounded-full blur-2xl group-hover:bg-crypto-primary/10 transition-colors duration-500"></div>
                <div className="absolute bottom-4 left-4 w-24 h-24 bg-crypto-secondary/5 rounded-full blur-xl group-hover:bg-crypto-secondary/10 transition-colors duration-500"></div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-card p-6 rounded-2xl border border-crypto-primary/20">
            <Globe2 className="text-crypto-primary" size={32} />
            <div className="text-left">
              <h3 className="font-bold text-foreground">Ready to start trading?</h3>
              <p className="text-muted-foreground text-sm">Join thousands of traders across Africa</p>
            </div>
            <Button variant="crypto" size="lg">
              Get Started Now
              <ArrowUpRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TradingSection;