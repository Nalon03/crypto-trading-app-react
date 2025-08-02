import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-crypto-primary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-black text-xl">H</span>
            </div>
            <span className="text-2xl font-black text-foreground">HEIROQLF</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#features" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
              Features
            </a>
            <a href="#products" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
              Products
            </a>
            <a href="#about" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
              About
            </a>
            <a href="#contact" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
              Contact
            </a>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="crypto-ghost">Sign In</Button>
            <Button variant="crypto" size="lg">Get Started</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground hover:text-crypto-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-card border-b border-crypto-primary/20 shadow-card">
            <nav className="flex flex-col space-y-4 p-6">
              <a href="#features" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
                Features
              </a>
              <a href="#products" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
                Products
              </a>
              <a href="#about" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
                About
              </a>
              <a href="#contact" className="text-foreground hover:text-crypto-primary transition-colors font-medium">
                Contact
              </a>
              <div className="flex flex-col space-y-3 pt-4 border-t border-crypto-primary/20">
                <Button variant="crypto-ghost" className="w-full">Sign In</Button>
                <Button variant="crypto" className="w-full">Get Started</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;