import { useState } from "react";
import { Link } from "wouter";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Shield, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Initiatives", href: "/initiatives" },
  { name: "Programs", href: "/programs" },
  { name: "Research", href: "/research" },
  { name: "Events", href: "/events" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={`fixed top-0 inset-x-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "bg-[#050816]/80 backdrop-blur-xl border-white/5 shadow-sm" : "bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group relative z-50" data-testid="link-home">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
            <Shield className="w-6 h-6" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white transition-transform group-hover:scale-[0.98]">
            Cyber<span className="text-primary">Peace</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-colors relative group"
              data-testid={`link-${link.name.toLowerCase()}`}
            >
              {link.name}
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-primary to-secondary scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Link href="/contact" data-testid="link-join">
            <Button variant="ghost" className="border border-white/20 text-white hover:bg-white/5 rounded-full px-6">
              Join Movement
            </Button>
          </Link>
          <Link href="/about" data-testid="link-get-started">
            <Button className="bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] text-[#050816] font-bold hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] rounded-full px-6 transition-all hover:scale-105 active:scale-95">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden relative z-50 text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: mobileMenuOpen ? 1 : 0, y: mobileMenuOpen ? 0 : -20 }}
        transition={{ duration: 0.2 }}
        className={`lg:hidden fixed inset-0 bg-[#050816]/95 backdrop-blur-3xl z-40 flex flex-col items-center justify-center gap-6 pt-20 ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {navLinks.map((link, i) => (
          <motion.div
            key={link.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: mobileMenuOpen ? 1 : 0, x: mobileMenuOpen ? 0 : -20 }}
            transition={{ delay: i * 0.05 + 0.1 }}
          >
            <Link
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-display font-black text-white/70 hover:text-primary transition-colors"
            >
              {link.name}
            </Link>
          </motion.div>
        ))}
        <motion.div 
          className="flex flex-col gap-4 w-full max-w-xs mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
            <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/5 rounded-full" size="lg">
              Join Movement
            </Button>
          </Link>
          <Link href="/about" onClick={() => setMobileMenuOpen(false)}>
            <Button className="w-full bg-gradient-to-r from-primary to-secondary text-[#050816] font-bold rounded-full" size="lg">
              Get Started
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </motion.header>
  );
}