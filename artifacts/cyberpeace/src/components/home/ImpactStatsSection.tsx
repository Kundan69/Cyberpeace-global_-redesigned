import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Countries Reached" },
  { value: "10M+", label: "People Impacted" },
  { value: "1000+", label: "Campaigns Run" },
  { value: "500+", label: "Global Partners" },
];

export function ImpactStatsSection() {
  return (
    <section className="py-20 bg-[#050816] relative border-b border-white/5">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A1025]/50 pointer-events-none" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-[#0A1025]/60 backdrop-blur-sm border border-white/5 rounded-2xl p-8 text-center relative group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-4xl md:text-5xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-white/60 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}