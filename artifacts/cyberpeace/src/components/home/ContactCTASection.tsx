import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function ContactCTASection() {
  return (
    <section className="py-32 bg-[#0A1025] relative overflow-hidden flex items-center justify-center">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-5xl md:text-7xl font-display font-black text-white mb-8">
            Ready to Build a Safer <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital World?</span>
          </h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">
            Join the alliance of enterprises, governments, and citizens deploying the future of digital trust.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <Button size="lg" className="w-full sm:w-auto bg-white text-[#050816] hover:bg-white/90 font-black rounded-full px-10 h-16 text-lg transition-transform hover:scale-105">
                Get in Touch
              </Button>
            </Link>
            <Link href="/research">
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/5 font-bold rounded-full px-10 h-16 text-lg transition-transform hover:scale-105">
                View Our Research
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}