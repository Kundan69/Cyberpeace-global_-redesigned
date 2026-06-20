import { useState } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { ArrowRight, ShieldCheck, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  { id: 1, category: "Defense", title: "Project Guardian Shield", desc: "Deploying enterprise-grade defensive protocols to vulnerable public sectors.", impact: "100k+ Protected" },
  { id: 2, category: "Education", title: "Cyber Scholar Initiative", desc: "Integrating advanced digital literacy modules into national education systems.", impact: "5M+ Students" },
  { id: 3, category: "Infrastructure", title: "Zero-Trust Mesh", desc: "Upgrading critical municipal infrastructure to zero-trust architectures.", impact: "50+ Cities" },
  { id: 4, category: "Defense", title: "Threat Intel Exchange", desc: "A decentralized network for real-time cyber threat data sharing among partners.", impact: "200+ Nodes" },
  { id: 5, category: "Policy", title: "Digital Rights Framework", desc: "A comprehensive policy package adopted by international coalitions.", impact: "12 Nations" },
  { id: 6, category: "Education", title: "CISO Masterclass", desc: "Intensive executive training for security leaders in emerging markets.", impact: "1000+ Execs" }
];

export default function ProgramsPage() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Defense", "Education", "Infrastructure", "Policy"];

  const filtered = filter === "All" ? programs : programs.filter(p => p.category === filter);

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
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Programs</span>
            </h1>
            <p className="text-xl text-white/60 mb-12">
              Actionable deployments translating strategic frameworks into real-world impact.
            </p>
            
            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    filter === cat 
                      ? "bg-primary text-[#050816] shadow-[0_0_15px_rgba(0,212,255,0.4)]" 
                      : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white border border-white/10"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#0A1025]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="group rounded-3xl overflow-hidden border border-white/10 bg-[#050816] relative hover:border-primary/40 transition-colors"
              >
                <div className="h-48 overflow-hidden relative border-b border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#050816] to-[#1a2342]" />
                  <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,rgba(0,212,255,0.2)_25%,transparent_25%,transparent_50%,rgba(0,212,255,0.2)_50%,rgba(0,212,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="w-16 h-16 text-primary/20" />
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full border border-primary/20">
                      {item.category}
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-white/60 mb-8 h-12 line-clamp-2">{item.desc}</p>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 text-sm font-medium text-white/50">
                      <ShieldCheck className="w-4 h-4 text-secondary" />
                      {item.impact}
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10 px-2">
                      Explore <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}