import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Basic globe animation effect code
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let time = 0;
    let animationFrame: number;
    
    const render = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const cw = canvas.width;
      const ch = canvas.height;
      const cx = cw / 2;
      const cy = ch / 2;
      const r = Math.min(cw, ch) * 0.4;
      
      ctx.clearRect(0, 0, cw, ch);
      
      // Draw dark globe base
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, 'rgba(5,8,22,0.95)');
      grad.addColorStop(0.5, 'rgba(0,20,60,0.8)');
      grad.addColorStop(1, 'rgba(0,40,100,0.6)');
      
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
      
      // Draw grid lines
      ctx.strokeStyle = 'rgba(0,212,255,0.2)';
      ctx.lineWidth = 1;
      
      for(let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r, r * (i/6) * Math.abs(Math.cos(time * 0.001)), 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      for(let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * (i/6) * Math.abs(Math.sin(time * 0.001)), r, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      
      time += 16;
      animationFrame = requestAnimationFrame(render);
    };
    
    render();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#050816] overflow-hidden flex flex-col items-center justify-center pt-20">
      {/* Background layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,rgba(0,212,255,0.08)_0%,transparent_70%)]" />
        
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
        
        {/* Light rays */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute bottom-[-10%] left-1/2 origin-bottom w-[1px] h-[120vmax]"
            style={{
              background: `linear-gradient(to top, rgba(0,212,255,0.06), transparent)`,
              rotate: `${(i - 3.5) * 15}deg`
            }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto z-20 mt-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-white/80 uppercase tracking-widest">Trusted by 500+ Organizations</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-black leading-none mb-6">
            Building a Safer<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Future</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-2xl mx-auto">
            The premium enterprise security platform empowering citizens, governments, and businesses to build a resilient and trusted internet.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/initiatives">
              <Button size="lg" className="bg-gradient-to-r from-[#00D4FF] to-[#3B82F6] text-[#050816] font-bold rounded-full px-8 h-14 text-base hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all hover:scale-105 active:scale-95">
                Explore Initiatives
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="ghost" className="border border-white/20 text-white hover:bg-white/5 rounded-full px-8 h-14 text-base transition-all hover:scale-105 active:scale-95">
                Join the Movement
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Globe visual */}
        <div className="relative w-full max-w-[800px] h-[500px] mt-10">
          <canvas ref={canvasRef} className="w-full h-full absolute inset-0 z-10" />
          
          {/* Orbital rings */}
          <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
            <motion.div 
              className="w-[80%] h-[80%] rounded-full border border-[#00D4FF]/30 shadow-[0_0_20px_rgba(0,212,255,0.1)] absolute"
              animate={{ rotateZ: 360, rotateX: 60 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
            />
            <motion.div 
              className="w-[90%] h-[90%] rounded-full border border-[#8B5CF6]/30 shadow-[0_0_20px_rgba(139,92,246,0.1)] absolute"
              animate={{ rotateZ: -360, rotateX: 70, rotateY: 20 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              style={{ transformStyle: "preserve-3d" }}
            />
          </div>

          {/* Floating stat cards */}
          {[
            { top: '20%', left: '0%', val: '50+', label: 'Countries' },
            { top: '10%', right: '0%', val: '10M+', label: 'People' },
            { bottom: '20%', left: '10%', val: '1k+', label: 'Campaigns' },
            { bottom: '15%', right: '10%', val: '500+', label: 'Partners' }
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + (i * 0.2) }}
              className="absolute z-20 bg-[#0A1025]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl flex flex-col items-center justify-center min-w-[120px]"
              style={{ top: stat.top, left: stat.left, right: stat.right, bottom: stat.bottom }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{stat.val}</span>
              <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}