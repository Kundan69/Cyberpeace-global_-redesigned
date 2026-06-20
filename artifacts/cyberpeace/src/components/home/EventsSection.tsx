import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { Link } from "wouter";

export function EventsSection() {
  return (
    <section className="py-32 bg-[#0A1025] relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
            Upcoming <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Operations</span>
          </h2>
        </motion.div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-0 md:pl-0">
          {[1, 2, 3].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="mb-12 relative pl-8 md:pl-0 md:flex md:gap-12 md:items-center"
            >
              {/* Timeline Dot */}
              <div className="absolute left-[-9px] md:left-auto md:right-1/2 md:translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-[#0A1025] z-10 shadow-[0_0_10px_rgba(0,212,255,0.8)]" />
              
              {/* Date Box (Left on Desktop) */}
              <div className="md:w-1/2 md:text-right md:pr-12 mb-4 md:mb-0">
                <div className="text-primary font-bold text-xl">Nov 15, 2024</div>
                <div className="text-white/50 text-sm">Geneva, Switzerland</div>
              </div>

              {/* Content Card (Right on Desktop) */}
              <div className="md:w-1/2 md:pl-12">
                <div className="p-6 rounded-2xl bg-[#050816] border border-white/5 hover:border-primary/30 transition-colors group cursor-pointer">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">Global Cyber Policy Summit</h3>
                  <p className="text-sm text-white/60 mb-4">A high-level assembly of international policymakers drafting the next iteration of cross-border data protection protocols.</p>
                  <Link href="/events" className="text-sm font-bold text-white flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Register Now
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}