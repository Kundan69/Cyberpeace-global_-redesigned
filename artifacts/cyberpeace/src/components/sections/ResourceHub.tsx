import { BookOpen, Video, ShieldCheck, FileCode2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ResourceHub() {
  const resources = [
    { title: "2024 Threat Landscape Report", desc: "Annual analysis of global cyber threats.", type: "Report", icon: FileCode2 },
    { title: "SME Cyber Defense Toolkit", desc: "Actionable security templates for small businesses.", type: "Toolkit", icon: ShieldCheck },
    { title: "Understanding Phishing", desc: "Animated explainer for general audiences.", type: "Video", icon: Video },
    { title: "Parent's Guide to Online Safety", desc: "Protecting children in the digital age.", type: "Guide", icon: BookOpen },
    { title: "Zero Trust Implementation", desc: "Technical architectural diagrams.", type: "Toolkit", icon: ShieldCheck },
    { title: "Digital Hygiene Basics", desc: "10-minute training module.", type: "Video", icon: Video },
  ];

  return (
    <section id="resources" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Resource Hub</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Open Knowledge Base</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((res, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-card border border-border hover:border-border/60 transition-colors flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 rounded-xl bg-background border border-border flex items-center justify-center text-cyan-400">
                  <res.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold px-2 py-1 bg-primary/5 rounded text-muted-foreground">
                  {res.type}
                </span>
              </div>
              
              <h4 className="text-xl font-bold text-foreground mb-2">{res.title}</h4>
              <p className="text-muted-foreground text-sm mb-6 flex-1">{res.desc}</p>
              
              <Button variant="outline" className="w-full border-border text-foreground hover:bg-primary/5 mt-auto">
                Access Resource
              </Button>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="link" className="text-primary hover:text-primary/80">
            View full library →
          </Button>
        </div>
      </div>
    </section>
  );
}