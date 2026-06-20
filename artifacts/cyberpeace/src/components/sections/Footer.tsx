import { Shield } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                <Shield className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">
                Cyber<span className="text-primary">Peace</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
              Empowering citizens, governments, and businesses to build a safer, more resilient digital world.
            </p>
            <div className="flex gap-2">
              <Input 
                placeholder="Subscribe to newsletter" 
                className="bg-background border-border text-foreground h-10 w-full max-w-[240px]"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground h-10 px-4">
                Subscribe
              </Button>
            </div>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-semibold mb-6">Organization</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Our Mission</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Leadership</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Initiatives</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Digital Literacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Child Safety</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Policy Advocacy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Capacity Building</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Research</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Transparency Report</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} CyberPeace Global NGO. All rights reserved.</p>
          <p>Made with ❤️ for a safer digital world.</p>
        </div>
      </div>
    </footer>
  );
}