import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export function ProgramsSection() {
  const programs = [
    { id: 1, title: "Project Guardian Shield", desc: "Deploying enterprise-grade defensive protocols to vulnerable public sectors across emerging markets.", impact: "100k+ Protected", image: "/images/programs-1.png" },
    { id: 2, title: "Zero-Trust Integration", desc: "Modernizing legacy municipal grids with continuous verification architecture.", impact: "50+ Cities Secured", image: "/images/programs-2.png" },
    { id: 3, title: "Threat Intel Exchange", desc: "A decentralized network for real-time cyber threat data sharing among global partners.", impact: "200+ Active Nodes", image: null }
  ];

  return (
    <section className="py-32 bg-[#0A1025] relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
              Flagship <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Programs</span>
            </h2>
            <p className="text-lg text-white/60">Actionable deployments translating strategic frameworks into real-world impact.</p>
          </div>
          <Link href="/programs">
            <button className="px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/5 font-bold transition-all">
              View All Programs
            </button>
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group rounded-3xl overflow-hidden border border-white/10 bg-[#050816] relative cursor-pointer"
            >
              <div className="h-64 overflow-hidden relative">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,#050816,#0A1025)]" />
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,#00D4FF_1px,transparent_1px)] bg-[length:20px_20px] group-hover:scale-110 transition-transform duration-700" />
                  </>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] to-transparent" />
              </div>
              <div className="p-8 relative z-10 -mt-16">
                <div className="bg-primary/20 text-primary text-xs font-bold px-3 py-1 rounded-full inline-block mb-4 border border-primary/30 backdrop-blur-md">
                  Active Deployment
                </div>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-white/60 mb-6 line-clamp-2">{item.desc}</p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-sm font-medium text-white/40">{item.impact}</span>
                  <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}