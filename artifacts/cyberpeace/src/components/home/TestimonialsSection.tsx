import { motion } from "framer-motion";

export function TestimonialsSection() {
  return (
    <section className="py-32 bg-[#050816] relative overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-black text-white">
          Voices of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Trust</span>
        </h2>
      </div>

      <div className="flex w-[200%] animate-marquee pb-4">
        <div className="flex justify-around items-center w-full gap-6 px-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="w-[400px] shrink-0 p-8 rounded-2xl bg-[#0A1025] border border-white/5">
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="text-white/80 text-lg mb-8 line-clamp-4">
                "Their enterprise-grade approach to digital literacy has completely transformed our municipal infrastructure defenses. Exceptional frameworks."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  JD
                </div>
                <div>
                  <div className="font-bold text-white">Jane Doe</div>
                  <div className="text-sm text-white/50">CISO, Global Corp</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}