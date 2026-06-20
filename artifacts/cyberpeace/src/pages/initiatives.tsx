import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { ShieldAlert, BookOpen, Baby, BrainCircuit, ShieldBan, Scale, Building2, FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const initiatives = [
  { icon: ShieldAlert, title: "Cyber Awareness", desc: "Building resilient communities through proactive education and threats mitigation training. We deploy scalable awareness campaigns across high-risk demographics.", programs: ["Awareness Month", "Corporate Training", "Public Campaigns"] },
  { icon: BookOpen, title: "Digital Literacy", desc: "Empowering individuals with critical skills to navigate the digital world safely. Our curriculum is adopted by educational institutions globally.", programs: ["School Curriculum", "Senior Cyber Skills", "Certification"] },
  { icon: Baby, title: "Child Online Safety", desc: "Creating secure digital environments and guardrails for the next generation. We partner with social platforms to enforce strict safety protocols.", programs: ["Safe Search", "Parental Controls", "School Partnerships"] },
  { icon: BrainCircuit, title: "AI Governance", desc: "Shaping ethical frameworks for artificial intelligence and emerging tech. We research the intersection of AI capabilities and enterprise security.", programs: ["Ethical AI Council", "Model Auditing", "Policy Drafting"] },
  { icon: ShieldBan, title: "Cybercrime Prevention", desc: "Collaborating with law enforcement to dismantle digital threat networks. We provide advanced telemetry to identify bad actors proactively.", programs: ["Threat Intel Sharing", "Dark Web Monitoring", "Incident Response"] },
  { icon: Scale, title: "Policy Advocacy", desc: "Drafting legislation that protects digital rights and enforces security standards at the nation-state level.", programs: ["Global Summit", "Legislative Consulting", "Rights Protection"] },
  { icon: Building2, title: "Capacity Building", desc: "Strengthening institutional defenses across government and private sectors with hands-on infrastructure upgrades.", programs: ["Infra Audits", "CISO Training", "Zero Trust Architecture"] },
  { icon: FlaskConical, title: "Research & Innovation", desc: "Pioneering new methodologies in threat detection and digital trust using advanced analytics and behavioral modeling.", programs: ["Threat Labs", "Quantum Security", "Behavioral Analysis"] }
];

export default function InitiativesPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-20 bg-[#050816] relative border-b border-white/5">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
              Global <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Initiatives</span>
            </h1>
            <p className="text-xl text-white/60">
              Our strategic frameworks address the most critical vulnerabilities in the modern digital ecosystem, delivering measurable impact across eight core domains.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#0A1025]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {initiatives.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#050816] border border-white/10 rounded-3xl p-8 hover:border-primary/30 transition-colors flex flex-col h-full"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-8">
                  <item.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">{item.title}</h2>
                <p className="text-white/60 mb-8 flex-1 text-lg">
                  {item.desc}
                </p>
                <div className="space-y-4 mb-8">
                  <div className="text-sm font-bold text-white/40 uppercase tracking-widest">Key Programs</div>
                  <div className="flex flex-wrap gap-2">
                    {item.programs.map((prog, j) => (
                      <span key={j} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-white/80">
                        {prog}
                      </span>
                    ))}
                  </div>
                </div>
                <Button variant="ghost" className="self-start text-primary hover:text-primary hover:bg-primary/10 gap-2 pl-0">
                  Explore Framework <ArrowRight className="w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}