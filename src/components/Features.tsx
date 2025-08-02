import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Globe, Coins, TrendingUp, Users } from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-16 rounded-full bg-gradient-primary mx-auto mb-6 flex items-center justify-center">
            <span className="text-white font-black text-2xl">H</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6">
            Accomplish
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Anything in Crypto
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our comprehensive platform provides all the tools you need to succeed in the cryptocurrency market.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Feature 1 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-primary/20 flex items-center justify-center mb-6 group-hover:bg-crypto-primary/30 transition-colors">
              <Zap className="text-crypto-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Lightning Fast</h3>
            <p className="text-muted-foreground leading-relaxed">
              Execute trades in milliseconds with our high-performance trading engine designed for speed and reliability.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-secondary/20 flex items-center justify-center mb-6 group-hover:bg-crypto-secondary/30 transition-colors">
              <Shield className="text-crypto-secondary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Bank-Grade Security</h3>
            <p className="text-muted-foreground leading-relaxed">
              Your assets are protected with military-grade encryption and multi-signature security protocols.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-accent/20 flex items-center justify-center mb-6 group-hover:bg-crypto-accent/30 transition-colors">
              <Globe className="text-crypto-accent" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Global Access</h3>
            <p className="text-muted-foreground leading-relaxed">
              Trade from anywhere in Africa with local payment methods and 24/7 customer support.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-primary/20 flex items-center justify-center mb-6 group-hover:bg-crypto-primary/30 transition-colors">
              <Coins className="text-crypto-primary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Multi-Currency</h3>
            <p className="text-muted-foreground leading-relaxed">
              Support for 100+ cryptocurrencies and major African fiat currencies for seamless trading.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-secondary/20 flex items-center justify-center mb-6 group-hover:bg-crypto-secondary/30 transition-colors">
              <TrendingUp className="text-crypto-secondary" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Advanced Analytics</h3>
            <p className="text-muted-foreground leading-relaxed">
              Professional trading tools with real-time charts, technical indicators, and market insights.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="group bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 hover:border-crypto-primary/40 transition-all duration-300 hover:shadow-card-hover">
            <div className="w-16 h-16 rounded-xl bg-crypto-accent/20 flex items-center justify-center mb-6 group-hover:bg-crypto-accent/30 transition-colors">
              <Users className="text-crypto-accent" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">Community Driven</h3>
            <p className="text-muted-foreground leading-relaxed">
              Join thousands of traders in our vibrant community with educational resources and support.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Button variant="crypto" size="lg" className="text-lg h-16 px-10">
            Explore All Features
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Features;