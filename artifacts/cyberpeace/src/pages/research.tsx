import { useState } from "react";
import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { Search, Download, FileText, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";

const publications = [
  { id: 1, type: "Policy Paper", title: "Global AI Governance Framework 2024", date: "Oct 2024", desc: "An analysis of emerging legislative patterns concerning artificial intelligence deployment in enterprise environments." },
  { id: 2, type: "Technical Report", title: "Zero-Trust Architecture in Municipal Systems", date: "Aug 2024", desc: "Evaluating the efficacy of continuous verification protocols in legacy public sector grids." },
  { id: 3, type: "Research", title: "Behavioral Analytics in Threat Detection", date: "Jun 2024", desc: "How machine learning models identify anomalous insider threats before data exfiltration occurs." },
  { id: 4, type: "Policy Paper", title: "Cross-Border Data Flows and Privacy", date: "Mar 2024", desc: "Harmonizing strict regional privacy laws with the realities of global cloud infrastructure." },
  { id: 5, type: "Technical Report", title: "Quantum-Resistant Encryption Protocols", date: "Jan 2024", desc: "Preparing current enterprise communication channels for post-quantum cryptographic threats." },
  { id: 6, type: "Research", title: "The Psychology of Phishing", date: "Nov 2023", desc: "Why advanced persistent threats still rely on human vulnerability, and how to patch the human firewall." },
];

export default function ResearchPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Policy Paper", "Technical Report", "Research"];

  const filtered = publications.filter(p => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || p.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <PageLayout>
      <section className="pt-32 pb-16 bg-[#050816] relative border-b border-white/5">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
              Threat <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Intelligence</span>
            </h1>
            <p className="text-xl text-white/60 mb-12">
              Data-driven insights, technical reports, and policy papers shaping the future of global cyber legislation.
            </p>

            {/* Search & Filter */}
            <div className="flex flex-col md:flex-row gap-4 max-w-3xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <Input 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search publications..." 
                  className="pl-12 h-14 bg-[#0A1025] border-white/10 text-white rounded-2xl focus-visible:ring-primary text-lg"
                />
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2 mt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all ${
                    filter === cat 
                      ? "bg-white/20 text-white border border-white/30" 
                      : "text-white/50 hover:text-white border border-transparent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Highlight */}
      <section className="py-12 bg-[#0A1025]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="rounded-3xl bg-gradient-to-br from-[#050816] to-[#0d1530] border border-primary/20 p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />
            <div className="relative z-10 md:w-2/3">
              <div className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase mb-4">
                Featured Report
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">State of Global Cyber Resilience 2024</h2>
              <p className="text-white/60 mb-8 text-lg">Our comprehensive annual review of threat landscapes, defense postures, and policy shifts across 50+ nations.</p>
              <button className="flex items-center gap-2 px-6 py-3 bg-primary text-[#050816] font-bold rounded-xl hover:shadow-[0_0_15px_rgba(0,212,255,0.4)] transition-all">
                Read Full Report <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-[#050816]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="p-8 rounded-2xl bg-[#0A1025] border border-white/5 hover:border-white/20 transition-all flex flex-col group"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold tracking-widest text-primary uppercase">{item.type}</div>
                    <div className="text-xs text-white/40">{item.date}</div>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-sm text-white/60 mb-8 flex-1">{item.desc}</p>
                <button className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white transition-colors mt-auto w-fit">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </motion.div>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-2 text-center py-20 text-white/50">
                No publications found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}