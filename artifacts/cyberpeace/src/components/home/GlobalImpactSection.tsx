import { motion } from "framer-motion";

export function GlobalImpactSection() {
  return (
    <section className="py-32 bg-[#050816] relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
            Global Reach, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Local Impact</span>
          </h2>
        </motion.div>

        {/* Abstract World Map placeholder */}
        <div className="relative w-full aspect-[2/1] max-h-[600px] border border-white/5 rounded-3xl bg-[#0A1025]/40 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at center, #00D4FF 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-white/40 text-sm font-mono tracking-widest uppercase"
          >
            [ Interactive Telemetry Map Active ]
          </motion.div>
          
          {/* Simulated node connections */}
          {[
            { top: '30%', left: '20%' },
            { top: '40%', left: '50%' },
            { top: '60%', left: '70%' },
            { top: '70%', left: '40%' },
          ].map((pos, i) => (
            <div key={i} className="absolute w-2 h-2 bg-primary rounded-full" style={pos}>
              <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}