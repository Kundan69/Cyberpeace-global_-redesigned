import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { Shield, Target, Heart, CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#050816] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,212,255,0.1)_0%,transparent_50%)] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-6">
              Who We Are
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
              Pioneering <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Trust</span>
            </h1>
            <p className="text-xl text-white/60">
              We are a global enterprise committed to securing the digital frontier for everyone. Our mission is to build a resilient, trusted, and safe internet through advanced threat intelligence and strategic policy frameworks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-24 bg-[#0A1025] relative">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "Our Mission", desc: "To protect vulnerable populations through proactive cyber defense and scalable enterprise-grade security protocols." },
              { icon: Target, title: "Our Vision", desc: "A digitally inclusive world where trust is the default protocol and every citizen can navigate the web safely." },
              { icon: Heart, title: "Our Values", desc: "Integrity, innovation, and an unwavering commitment to digital rights and global collaboration." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-3xl bg-[#050816] border border-white/5 hover:border-primary/30 transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6">
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 bg-[#050816]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-black text-white">Our Journey</h2>
          </div>
          <div className="max-w-4xl mx-auto relative border-l border-white/10 ml-4 md:ml-auto">
            {[
              { year: "2018", title: "Foundation", desc: "Established with a core team of 5 cybersecurity experts in Geneva." },
              { year: "2020", title: "Global Expansion", desc: "Opened operational hubs in APAC and NA, scaling our threat intelligence network." },
              { year: "2022", title: "Enterprise Platform Launch", desc: "Deployed our flagship security frameworks to 100+ government entities." },
              { year: "2024", title: "AI Governance Initiative", desc: "Leading the global conversation on ethical AI security models." }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="mb-12 relative pl-8 md:pl-0 md:flex md:gap-12 md:items-center group"
              >
                <div className="absolute left-[-9px] md:left-auto md:right-1/2 md:translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-[#050816] group-hover:shadow-[0_0_15px_rgba(0,212,255,0.8)] transition-shadow" />
                <div className="md:w-1/2 md:text-right md:pr-12 mb-2 md:mb-0">
                  <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{item.year}</div>
                </div>
                <div className="md:w-1/2 md:pl-12">
                  <h4 className="text-xl font-bold text-white mb-2">{item.title}</h4>
                  <p className="text-white/60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Team (Abstract) */}
      <section className="py-24 bg-[#0A1025] border-t border-white/5">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-4xl font-display font-black text-white mb-6">Driven by Experts</h2>
          <p className="text-lg text-white/60 mb-12">
            Our leadership comprises veterans from top-tier intelligence agencies, tech enterprises, and international policy organizations.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-6 rounded-2xl bg-[#050816] border border-white/5 text-center"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-primary/20 mb-4 border border-primary/30 flex items-center justify-center font-bold text-primary">
                  L{i}
                </div>
                <div className="text-white font-bold mb-1">Director</div>
                <div className="text-xs text-white/40 uppercase tracking-wider">Division {i}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}