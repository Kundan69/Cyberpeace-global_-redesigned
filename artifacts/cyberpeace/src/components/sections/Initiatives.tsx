import { motion } from "framer-motion";
import { Shield, BookOpen, Baby, BrainCircuit, ShieldAlert, Scale, GraduationCap, Lightbulb } from "lucide-react";

export function Initiatives() {
  const initiatives = [
    { icon: Shield, title: "Cyber Awareness", desc: "Global campaigns to educate citizens on digital hygiene." },
    { icon: BookOpen, title: "Digital Literacy", desc: "Bridging the digital divide with foundational tech skills." },
    { icon: Baby, title: "Child Online Safety", desc: "Protecting the most vulnerable users from digital harm." },
    { icon: BrainCircuit, title: "AI Governance", desc: "Advocating for ethical and responsible AI development." },
    { icon: ShieldAlert, title: "Cybercrime Prevention", desc: "Collaborating with law enforcement to disrupt threats." },
    { icon: Scale, title: "Policy Advocacy", desc: "Shaping cyber norms and international digital laws." },
    { icon: GraduationCap, title: "Capacity Building", desc: "Training the next generation of cyber defenders." },
    { icon: Lightbulb, title: "Research & Innovation", desc: "Data-driven insights to anticipate future cyber trends." },
  ];

  return (
    <section id="initiatives" className="py-24 relative bg-card">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Core Initiatives</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Strategic Focus Areas</h3>
          <p className="text-muted-foreground text-lg">
            Our multi-pronged approach addresses the complex challenges of the modern digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group relative p-8 rounded-2xl bg-background border border-border hover:border-primary/50 overflow-hidden"
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/5 border border-border flex items-center justify-center text-foreground group-hover:text-cyan-400 group-hover:border-cyan-400/30 transition-colors mb-6">
                  <item.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-display font-bold text-foreground mb-3">{item.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}