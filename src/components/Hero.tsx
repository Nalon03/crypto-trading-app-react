import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-hero"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-crypto-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crypto-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-foreground mb-6 leading-tight">
            Redefining Crypto
            <br />
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Finance for Africa
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience seamless cryptocurrency trading, lending, and financial services 
            designed specifically for the African market.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button variant="crypto" size="lg" className="text-lg h-16 px-8 min-w-[200px]">
              Start Trading Now
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="crypto-outline" size="lg" className="text-lg h-16 px-8 min-w-[200px]">
              <Play className="mr-2" size={20} />
              Watch Demo
            </Button>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-crypto-primary mb-2">$2.5B+</div>
              <div className="text-muted-foreground text-lg">Trading Volume</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-crypto-secondary mb-2">500K+</div>
              <div className="text-muted-foreground text-lg">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-crypto-accent mb-2">24/7</div>
              <div className="text-muted-foreground text-lg">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;