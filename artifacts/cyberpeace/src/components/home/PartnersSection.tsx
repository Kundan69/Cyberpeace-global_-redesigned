import { motion } from "framer-motion";

export function PartnersSection() {
  const partners = ["Microsoft", "Google", "Palo Alto Networks", "UNICEF", "Interpol", "Cisco", "CrowdStrike", "AWS"];

  return (
    <section className="py-24 bg-[#0A1025] relative border-y border-white/5 overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-12">
        <p className="text-sm font-bold tracking-widest uppercase text-white/40">Trusted by Global Leaders</p>
      </div>

      <div className="flex flex-col gap-6 relative z-10 w-full overflow-hidden">
        {/* Row 1 */}
        <div className="flex w-[200%] animate-marquee">
          <div className="flex w-full justify-around items-center">
            {[...partners, ...partners].map((name, i) => (
              <div key={i} className="px-8 py-4 rounded-xl bg-[#050816]/50 border border-white/5 text-white/60 font-display font-bold text-xl hover:text-white transition-colors cursor-default whitespace-nowrap">
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}