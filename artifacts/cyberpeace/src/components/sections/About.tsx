import { motion } from "framer-motion";
import { Target, Eye, Heart, ShieldCheck } from "lucide-react";

export function About() {
  const values = [
    { icon: Target, title: "Mission", text: "To empower citizens, governments, and businesses globally with the knowledge and tools to ensure cyber resilience and a peaceful digital environment." },
    { icon: Eye, title: "Vision", text: "A secure, resilient, and inclusive digital world where technology serves as a force for good, unhindered by cyber threats." },
    { icon: Heart, title: "Values", text: "Integrity, Collaboration, Innovation, and Digital Empathy guide every initiative we undertake across the globe." },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.05)_0%,transparent_70%)]" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">About CyberPeace</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Securing the Digital Frontier</h3>
          <p className="text-muted-foreground text-lg">
            We are a global NGO dedicated to promoting cyber peace, online safety, and digital trust. Operating at the intersection of technology and human rights, we partner with world leaders to build a resilient cyberspace.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {values.map((item, idx) => (
              <div key={idx} className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all hover:bg-primary/[0.03] flex gap-6 items-start">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <item.icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-display font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-border bg-muted/30 relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10" />
              <img
                src="/images/about-illustration.png"
                alt="Global cybersecurity network visualization"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              
              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 z-20">
                <div className="p-4 rounded-xl bg-background/80 backdrop-blur-md border border-border flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">Global Trust Index</div>
                    <div className="text-sm text-muted-foreground">Certified Partner NGO</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/20 blur-2xl rounded-full" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-cyan-500/20 blur-3xl rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}