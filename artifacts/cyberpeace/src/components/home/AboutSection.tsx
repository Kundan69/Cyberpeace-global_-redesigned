import { motion } from "framer-motion";
import { Shield, Target, Heart } from "lucide-react";

export function AboutSection() {
  return (
    <section className="py-32 bg-[#0A1025] relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              About Us
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
              Our Mission to Secure the Digital World
            </h2>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              We operate at the intersection of technology, policy, and society to ensure that the internet remains a force for good. Our enterprise-grade solutions scale globally.
            </p>

            <div className="space-y-6">
              {[
                { icon: Shield, title: "Mission", desc: "To protect vulnerable populations through proactive cyber defense." },
                { icon: Target, title: "Vision", desc: "A digitally inclusive world where trust is the default protocol." },
                { icon: Heart, title: "Values", desc: "Integrity, innovation, and unwavering commitment to digital rights." }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-[#050816] border border-white/10 flex items-center justify-center text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">{item.title}</h4>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[600px] rounded-3xl border border-white/10 bg-[#050816] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.1)_0%,transparent_60%)]" />
            {/* Minimalist abstract representation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80%] h-[80%] rounded-full border border-primary/20 animate-pulse" />
              <div className="w-[60%] h-[60%] absolute rounded-full border border-secondary/20" />
              <Shield className="w-32 h-32 text-primary opacity-50 absolute group-hover:scale-110 transition-transform duration-700" />
            </div>
          </motion.div>
        </div>

        {/* Timeline */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="flex overflow-x-auto pb-8 gap-8 snap-x">
            {[2018, 2019, 2021, 2023, 2024].map((year, i) => (
              <motion.div 
                key={year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="min-w-[280px] snap-center"
              >
                <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white/20 to-white/5 mb-4">{year}</div>
                <div className="h-1 w-full bg-white/10 rounded-full mb-4 relative">
                  <div className="absolute left-0 top-0 h-full w-1/3 bg-primary rounded-full" />
                </div>
                <h4 className="text-white font-bold mb-2">Global Milestone {i+1}</h4>
                <p className="text-sm text-white/50">Expanded operations and established key partnerships across multiple continents.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}