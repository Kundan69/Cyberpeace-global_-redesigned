import { motion } from "framer-motion";
import { Link } from "wouter";
import { ShieldAlert, BookOpen, Baby, BrainCircuit, ShieldBan, Scale, Building2, FlaskConical, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

const initiatives = [
  { icon: ShieldAlert, title: "Cyber Awareness", desc: "Building resilient communities through proactive education and threats mitigation training." },
  { icon: BookOpen, title: "Digital Literacy", desc: "Empowering individuals with critical skills to navigate the digital world safely." },
  { icon: Baby, title: "Child Online Safety", desc: "Creating secure digital environments and guardrails for the next generation." },
  { icon: BrainCircuit, title: "AI Governance", desc: "Shaping ethical frameworks for artificial intelligence and emerging tech." },
  { icon: ShieldBan, title: "Cybercrime Prevention", desc: "Collaborating with law enforcement to dismantle digital threat networks." },
  { icon: Scale, title: "Policy Advocacy", desc: "Drafting legislation that protects digital rights and enforces security standards." },
  { icon: Building2, title: "Capacity Building", desc: "Strengthening institutional defenses across government and private sectors." },
  { icon: FlaskConical, title: "Research & Innovation", desc: "Pioneering new methodologies in threat detection and digital trust." }
];

function TiltCard({ item, index }: { item: typeof initiatives[0], index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group perspective-1000 h-full"
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: rotation.x, rotateY: rotation.y }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        style={{ transformStyle: "preserve-3d" }}
        className="h-full bg-[#0A1025]/60 backdrop-blur-md border border-white/5 rounded-2xl p-6 transition-all duration-300 hover:border-primary/40 relative overflow-hidden flex flex-col"
      >
        {/* Hover Glow */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-transparent border border-primary/20 flex items-center justify-center text-primary mb-6" style={{ transform: "translateZ(30px)" }}>
          <item.icon className="w-6 h-6" />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3" style={{ transform: "translateZ(20px)" }}>{item.title}</h3>
        <p className="text-sm text-white/60 mb-6 flex-1" style={{ transform: "translateZ(10px)" }}>{item.desc}</p>
        
        <Link href="/initiatives" className="inline-flex items-center text-sm font-bold text-primary group-hover:text-white transition-colors mt-auto w-fit" style={{ transform: "translateZ(20px)" }}>
          Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </motion.div>
  );
}

export function InitiativesSection() {
  return (
    <section className="py-32 bg-[#050816] relative" id="initiatives">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
            Strategic <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Initiatives</span>
          </h2>
          <p className="text-lg text-white/60">Comprehensive frameworks designed to fortify every layer of the digital ecosystem.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {initiatives.map((item, i) => (
            <TiltCard key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}