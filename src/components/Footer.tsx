import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Github, Mail, ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-crypto-darker border-t border-crypto-primary/20">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                <span className="text-white font-black text-xl">H</span>
              </div>
              <span className="text-2xl font-black text-foreground">HEIROQLF</span>
            </div>
            <p className="text-muted-foreground text-lg mb-6 max-w-md">
              Redefining cryptocurrency finance for Africa with cutting-edge technology, 
              unmatched security, and seamless user experience.
            </p>
            <div className="flex space-x-4">
              <Button variant="crypto-ghost" size="icon">
                <Twitter size={20} />
              </Button>
              <Button variant="crypto-ghost" size="icon">
                <Linkedin size={20} />
              </Button>
              <Button variant="crypto-ghost" size="icon">
                <Github size={20} />
              </Button>
              <Button variant="crypto-ghost" size="icon">
                <Mail size={20} />
              </Button>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">Products</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Spot Trading
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Futures Trading
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Crypto Lending
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Staking Rewards
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  About Us
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Careers
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Security
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors flex items-center group">
                  Contact
                  <ArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-gradient-card p-8 rounded-2xl border border-crypto-primary/20 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Stay Updated</h3>
              <p className="text-muted-foreground">Get the latest crypto market insights and platform updates.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 min-w-[300px]">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-background border border-crypto-primary/20 rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-crypto-primary"
              />
              <Button variant="crypto">Subscribe</Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-crypto-primary/20">
          <div className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2024 HEIROQLF. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-muted-foreground hover:text-crypto-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;