import { motion } from "framer-motion";
import { ArrowUpRight, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Programs() {
  const programs = [
    {
      title: "Global CyberEd Network",
      desc: "An international curriculum deployment training 5 million students in essential cyber defense principles.",
      metric: "5M+ Students Enrolled",
      img: "/images/program-1.png",
    },
    {
      title: "AI Policy Framework 2025",
      desc: "Working with 30+ governments to establish unified ethical guidelines for autonomous systems.",
      metric: "30+ Member Nations",
      img: "/images/program-2.png",
    }
  ];

  return (
    <section id="programs" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Programs & Projects</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Active Operations</h3>
          </div>
          <Button variant="outline" className="border-border text-foreground hover:bg-primary/5">
            View All Programs
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {programs.map((program, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group rounded-3xl overflow-hidden bg-card border border-border flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10" />
                <img 
                  src={program.img} 
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 z-20 bg-background/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-border flex items-center gap-2 text-sm font-medium text-foreground">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  Active
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <h4 className="text-2xl font-display font-bold text-foreground mb-4">{program.title}</h4>
                <p className="text-muted-foreground mb-6 flex-1">{program.desc}</p>
                
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                  <div className="text-sm font-medium text-cyan-400">
                    {program.metric}
                  </div>
                  <Button variant="ghost" className="hover:bg-primary/5 text-foreground p-0 h-auto gap-2">
                    Learn More <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}