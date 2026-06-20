import { motion } from "framer-motion";
import { Link } from "wouter";
import { Download, FileText } from "lucide-react";

export function ResearchSection() {
  return (
    <section className="py-32 bg-[#050816] relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
              Threat <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Intelligence</span>
            </h2>
            <p className="text-lg text-white/60">Data-driven insights and policy papers shaping the future of global cyber legislation.</p>
          </motion.div>
          <Link href="/research">
            <button className="px-6 py-3 rounded-full border border-white/20 text-white hover:bg-white/5 font-bold transition-all">
              Research Hub
            </button>
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 md:p-8 rounded-2xl bg-[#0A1025] border border-white/5 flex flex-col sm:flex-row gap-6 items-start group"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold tracking-widest text-primary uppercase">Policy Paper</span>
                  <span className="text-xs text-white/40">Oct 2024</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">Global AI Governance Framework 2024</h3>
                <p className="text-sm text-white/60 mb-6">An analysis of emerging legislative patterns concerning artificial intelligence deployment in enterprise environments.</p>
                <button className="flex items-center gap-2 text-sm font-bold text-white/80 hover:text-white transition-colors">
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}