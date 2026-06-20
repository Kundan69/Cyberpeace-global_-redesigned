import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function News() {
  return (
    <section className="py-24 relative bg-card border-y border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">News & Insights</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Latest Dispatches</h3>
          </div>
          <Button variant="outline" className="border-border text-foreground hover:bg-primary/5">
            View All News
          </Button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Featured Article */}
          <div className="lg:col-span-7 group cursor-pointer">
            <div className="rounded-3xl overflow-hidden aspect-video relative mb-6">
              <img 
                src="/images/news-featured.png" 
                alt="Cyber Summit" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-md mb-3 inline-block">Press Release</span>
              </div>
            </div>
            <div className="space-y-3">
              <div className="text-sm text-muted-foreground">October 24, 2024</div>
              <h4 className="text-3xl font-display font-bold text-foreground group-hover:text-primary transition-colors">
                CyberPeace Announces $50M Global Initiative for Developing Nations
              </h4>
              <p className="text-muted-foreground text-lg leading-relaxed">
                A landmark coalition between tech giants and international bodies aims to harden critical infrastructure in emerging economies against state-sponsored threats.
              </p>
            </div>
          </div>

          {/* Smaller Articles */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {[
              {
                title: "Understanding the New EU Cyber Resilience Act",
                date: "Oct 18, 2024",
                tag: "Policy",
              },
              {
                title: "Report: Ransomware Tactics Shift Toward Extortion Without Encryption",
                date: "Oct 12, 2024",
                tag: "Research",
              },
              {
                title: "CyberPeace Volunteers Reach 1 Million Students in India",
                date: "Oct 05, 2024",
                tag: "Impact",
              }
            ].map((news, idx) => (
              <div key={idx} className="group cursor-pointer flex flex-col justify-center pb-8 border-b border-border last:border-0 last:pb-0">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-semibold text-primary">{news.tag}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{news.date}</span>
                </div>
                <h5 className="text-xl font-bold text-foreground group-hover:text-cyan-400 transition-colors mb-2">
                  {news.title}
                </h5>
                <div className="flex items-center text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors mt-2">
                  Read article <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}