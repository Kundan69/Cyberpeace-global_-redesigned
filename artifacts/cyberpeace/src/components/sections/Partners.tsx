import { motion } from "framer-motion";

export function Partners() {
  const partnersRow1 = ["United Nations", "Interpol", "Microsoft", "Google", "MIT", "Oxford University", "World Economic Forum", "Cisco", "NATO"];
  const partnersRow2 = ["Stanford", "Amnesty International", "IBM Security", "Cloudflare", "European Union", "Palo Alto Networks", "CrowdStrike", "Red Cross"];

  return (
    <section id="partners" className="py-24 relative bg-background overflow-hidden border-y border-border">
      <div className="container mx-auto px-4 text-center mb-16">
        <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Global Network</h2>
        <h3 className="text-3xl font-display font-bold text-foreground">Trusted by Leaders Worldwide</h3>
      </div>

      <div className="relative flex flex-col gap-6">
        {/* Gradients to mask edges */}
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Row 1 */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: 40, repeat: Infinity }}
            className="flex gap-4 shrink-0 pr-4"
          >
            {[...partnersRow1, ...partnersRow1].map((partner, idx) => (
              <div 
                key={idx}
                className="px-8 py-4 rounded-xl bg-card border border-border backdrop-blur-md whitespace-nowrap text-lg font-medium text-foreground/70"
              >
                {partner}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{ ease: "linear", duration: 45, repeat: Infinity }}
            className="flex gap-4 shrink-0 pr-4"
          >
            {[...partnersRow2, ...partnersRow2].map((partner, idx) => (
              <div 
                key={idx}
                className="px-8 py-4 rounded-xl bg-card border border-border backdrop-blur-md whitespace-nowrap text-lg font-medium text-foreground/70"
              >
                {partner}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}