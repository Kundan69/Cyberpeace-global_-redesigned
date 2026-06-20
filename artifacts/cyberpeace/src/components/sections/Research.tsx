import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Download, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const categories = ["All", "Policy Brief", "Technical Report", "White Paper", "Research Paper"];

const publications = [
  {
    title: "The State of Global Cyber Trust 2024",
    category: "Technical Report",
    date: "Oct 2024",
    abstract: "A comprehensive analysis of trust metrics across 50 nations, highlighting vulnerabilities in critical infrastructure.",
  },
  {
    title: "Regulating Autonomous Cyber Weapons",
    category: "Policy Brief",
    date: "Sep 2024",
    abstract: "Recommendations for international bodies regarding the deployment and containment of AI-driven offensive capabilities.",
  },
  {
    title: "Digital Literacy in Emerging Economies",
    category: "Research Paper",
    date: "Aug 2024",
    abstract: "A case study on the correlation between foundational digital education and reduction in localized phishing success rates.",
  },
  {
    title: "Zero Trust Architecture for NGOs",
    category: "White Paper",
    date: "Jul 2024",
    abstract: "Implementation guidelines for non-profit organizations operating in high-risk digital environments.",
  }
];

export function Research() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All" 
    ? publications 
    : publications.filter(p => p.category === activeTab);

  return (
    <section id="research" className="py-24 relative bg-card">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Research & Publications</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Actionable Intelligence</h3>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                    activeTab === cat 
                      ? "bg-primary text-primary-foreground border-primary" 
                      : "bg-background text-muted-foreground border-border hover:text-primary hover:border-border/60"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search publications..." 
                className="pl-9 bg-background border-border text-foreground focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="space-y-4">
            {filtered.map((pub, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-background border border-border hover:border-border/60 transition-colors flex flex-col md:flex-row gap-6 items-start md:items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary shrink-0">
                  <FileText className="w-6 h-6" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-primary px-2 py-1 bg-cyan-400/10 rounded-md">
                      {pub.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{pub.date}</span>
                  </div>
                  <h4 className="text-xl font-bold text-foreground mb-2">{pub.title}</h4>
                  <p className="text-muted-foreground text-sm line-clamp-2">{pub.abstract}</p>
                </div>

                <Button variant="outline" className="border-border hover:bg-primary/5 w-full md:w-auto shrink-0 text-foreground">
                  <Download className="w-4 h-4 mr-2" /> Download PDF
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}