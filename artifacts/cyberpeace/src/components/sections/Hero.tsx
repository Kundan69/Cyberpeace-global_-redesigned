import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users, Globe, MapPin, Handshake } from "lucide-react";

interface Dot {
  lat: number;
  lng: number;
  size: number;
  pulse: boolean;
}

const GLOBE_DOTS: Dot[] = [
  { lat: 40.7, lng: -74.0, size: 3, pulse: true },
  { lat: 51.5, lng: -0.1, size: 3, pulse: true },
  { lat: 35.7, lng: 139.7, size: 2.5, pulse: false },
  { lat: 28.6, lng: 77.2, size: 2.5, pulse: true },
  { lat: -33.9, lng: 18.4, size: 2, pulse: false },
  { lat: 1.3, lng: 103.8, size: 2, pulse: true },
  { lat: 48.9, lng: 2.3, size: 2.5, pulse: false },
  { lat: 55.8, lng: 37.6, size: 2, pulse: false },
  { lat: -23.5, lng: -46.6, size: 2, pulse: true },
  { lat: 31.2, lng: 121.5, size: 3, pulse: false },
  { lat: 19.1, lng: 72.9, size: 2, pulse: false },
  { lat: 25.2, lng: 55.3, size: 2.5, pulse: true },
  { lat: -34.6, lng: -58.4, size: 1.5, pulse: false },
  { lat: 37.6, lng: -122.4, size: 2.5, pulse: true },
  { lat: 52.5, lng: 13.4, size: 2, pulse: false },
  { lat: 41.0, lng: 29.0, size: 2, pulse: false },
  { lat: 6.5, lng: 3.4, size: 1.5, pulse: true },
  { lat: 45.5, lng: -73.6, size: 1.5, pulse: false },
  { lat: -37.8, lng: 144.9, size: 1.5, pulse: false },
  { lat: 59.9, lng: 10.7, size: 1.5, pulse: false },
];

function latLngToXY(
  lat: number,
  lng: number,
  rotation: number,
  cx: number,
  cy: number,
  r: number
): { x: number; y: number; visible: boolean } {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + rotation) * (Math.PI / 180);
  const x3 = r * Math.sin(phi) * Math.cos(theta);
  const y3 = r * Math.cos(phi);
  const z3 = r * Math.sin(phi) * Math.sin(theta);
  return { x: cx + x3, y: cy - y3, visible: z3 > 0 };
}

const STATS = [
  { value: "50+", label: "Countries Reached", icon: Globe, pos: "top-left" },
  { value: "10M+", label: "People Impacted", icon: Users, pos: "top-right" },
  { value: "1000+", label: "Campaigns Run", icon: MapPin, pos: "bottom-left" },
  { value: "500+", label: "Collaborations", icon: Handshake, pos: "bottom-right" },
];

export function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotationRef = useRef(0);
  const pulseRef = useRef(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const drawGlobe = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) * 0.38;

      rotationRef.current += 0.12;
      pulseRef.current += 0.04;

      // Outer glow halo
      const outerGlow = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 1.6);
      outerGlow.addColorStop(0, "rgba(37, 99, 235, 0.1)");
      outerGlow.addColorStop(0.5, "rgba(99, 102, 241, 0.05)");
      outerGlow.addColorStop(1, "transparent");
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 1.6, 0, Math.PI * 2);
      ctx.fill();

      // Inner atmosphere — light blue sphere
      const innerGlow = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.25, 0, cx, cy, r);
      innerGlow.addColorStop(0, "rgba(219, 234, 254, 0.95)");
      innerGlow.addColorStop(0.4, "rgba(191, 219, 254, 0.85)");
      innerGlow.addColorStop(0.75, "rgba(147, 197, 253, 0.7)");
      innerGlow.addColorStop(1, "rgba(59, 130, 246, 0.5)");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = innerGlow;
      ctx.fill();

      // Globe border glow
      const borderGrad = ctx.createRadialGradient(cx, cy, r - 2, cx, cy, r + 10);
      borderGrad.addColorStop(0, "rgba(37, 99, 235, 0.7)");
      borderGrad.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(37, 99, 235, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Latitude lines
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();
      for (let lat = -75; lat <= 75; lat += 15) {
        const phi = (90 - lat) * (Math.PI / 180);
        const ry = r * Math.cos(phi);
        const rx = r * Math.abs(Math.sin(phi));
        ctx.beginPath();
        ctx.ellipse(cx, cy - ry + r * Math.cos(phi), rx, Math.abs(ry * 0.15), 0, 0, Math.PI * 2);

        const lineAlpha = lat === 0 ? 0.5 : 0.2;

        const steps = 80;
        ctx.beginPath();
        for (let step = 0; step <= steps; step++) {
          const lng = (step / steps) * 360 - 180;
          const { x, y, visible } = latLngToXY(lat, lng, rotationRef.current, cx, cy, r);
          if (step === 0 || !visible) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(37, 99, 235, ${lineAlpha})`;
        ctx.lineWidth = lat === 0 ? 0.8 : 0.4;
        ctx.stroke();
      }

      // Longitude lines
      for (let lng = 0; lng < 360; lng += 20) {
        ctx.beginPath();
        const steps = 80;
        for (let step = 0; step <= steps; step++) {
          const lat = (step / steps) * 180 - 90;
          const { x, y, visible } = latLngToXY(lat, lng, rotationRef.current, cx, cy, r);
          if (step === 0 || !visible) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = "rgba(0, 150, 255, 0.1)";
        ctx.lineWidth = 0.4;
        ctx.stroke();
      }
      ctx.restore();

      // Draw city dots
      GLOBE_DOTS.forEach((dot, i) => {
        const { x, y, visible } = latLngToXY(dot.lat, dot.lng, rotationRef.current, cx, cy, r);
        if (!visible) return;

        const pulse = dot.pulse
          ? 0.6 + 0.4 * Math.sin(pulseRef.current + i * 1.2)
          : 1;

        // Outer pulse ring
        if (dot.pulse) {
          const pulseSize = dot.size * (1.5 + 1.5 * Math.abs(Math.sin(pulseRef.current + i * 1.2)));
          const g = ctx.createRadialGradient(x, y, 0, x, y, pulseSize * 3);
          g.addColorStop(0, `rgba(0, 230, 255, ${0.4 * pulse})`);
          g.addColorStop(1, "transparent");
          ctx.beginPath();
          ctx.arc(x, y, pulseSize * 3, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
        }

        // Core dot
        const dotGrad = ctx.createRadialGradient(x, y, 0, x, y, dot.size * 2);
        dotGrad.addColorStop(0, `rgba(100, 230, 255, ${pulse})`);
        dotGrad.addColorStop(0.5, `rgba(0, 150, 255, ${pulse * 0.8})`);
        dotGrad.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(x, y, dot.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = dotGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, dot.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 240, 255, ${pulse})`;
        ctx.fill();
      });

      // Connection arcs between random dots
      const visibleDots = GLOBE_DOTS.map((dot, i) => ({
        ...latLngToXY(dot.lat, dot.lng, rotationRef.current, cx, cy, r),
        i,
      })).filter(d => d.visible);

      const pairs = [[0, 6], [1, 4], [2, 9], [3, 11], [5, 14]];
      pairs.forEach(([a, b]) => {
        const da = visibleDots.find(d => d.i === a);
        const db = visibleDots.find(d => d.i === b);
        if (!da || !db) return;
        const mx = (da.x + db.x) / 2;
        const my = (da.y + db.y) / 2 - Math.hypot(da.x - db.x, da.y - db.y) * 0.3;
        ctx.beginPath();
        ctx.moveTo(da.x, da.y);
        ctx.quadraticCurveTo(mx, my, db.x, db.y);
        const arcAlpha = 0.15 + 0.1 * Math.sin(pulseRef.current * 0.7);
        ctx.strokeStyle = `rgba(0, 220, 255, ${arcAlpha})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      });

      animRef.current = requestAnimationFrame(drawGlobe);
    };

    window.addEventListener("resize", resize);
    resize();
    drawGlobe();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse 100% 80% at 50% 0%, #dbeafe 0%, #eff6ff 35%, #f0f7ff 60%, #ffffff 100%)" }}
    >
      {/* Light rays background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 origin-left"
            style={{
              width: "120vmax",
              height: "1px",
              transform: `translateY(-50%) rotate(${i * 30}deg)`,
              background: `linear-gradient(to right, transparent 0%, rgba(37,${99 + i * 6},${235 - i * 4},0.08) 30%, transparent 100%)`,
            }}
          />
        ))}
        {/* Central glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: "60vmin",
            height: "60vmin",
            background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(96,165,250,0.08) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "linear-gradient(rgba(37,99,235,1) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Floating holographic bg cards */}
      {[
        { top: "12%", right: "6%", w: "130px", rotate: "8deg" },
        { top: "28%", right: "3%", w: "100px", rotate: "-5deg" },
        { bottom: "28%", right: "5%", w: "110px", rotate: "4deg" },
      ].map((s, i) => (
        <motion.div
          key={i}
          className="absolute hidden lg:block rounded-xl border border-border overflow-hidden z-10"
          style={{ top: s.top, right: s.right, bottom: s.bottom, width: s.w, height: "70px", rotate: s.rotate }}
          animate={{ y: [0, -8, 0], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 4 + i * 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-full h-full" style={{ background: "rgba(239,246,255,0.85)", backdropFilter: "blur(12px)" }}>
            <div className="flex flex-col gap-1 p-2">
              <div className="h-1.5 w-16 rounded" style={{ background: "rgba(37,99,235,0.3)" }} />
              <div className="h-1 w-10 rounded" style={{ background: "rgba(37,99,235,0.15)" }} />
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, j) => (
                  <div key={j} className="h-4 flex-1 rounded-sm" style={{ background: `rgba(37,${99 + j * 15},235,${0.15 + j * 0.06})` }} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      ))}

      {/* Globe + Stat Cards */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-20">
        <div className="relative flex items-center justify-center" style={{ height: "min(58vmin, 480px)" }}>
          {/* Canvas Globe */}
          <motion.canvas
            ref={canvasRef}
            className="w-full h-full"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />

          {/* Orbital Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Ring 1 — equatorial cyan */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: "78%", height: "78%",
                border: "1px solid rgba(0, 220, 255, 0.35)",
                boxShadow: "0 0 12px rgba(0,220,255,0.2), inset 0 0 12px rgba(0,220,255,0.05)",
                transform: "rotateX(75deg) rotateZ(0deg)",
              }}
              animate={{ rotateZ: [0, 360] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
            {/* Ring 2 — tilted purple */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: "88%", height: "88%",
                border: "1px solid rgba(160, 80, 255, 0.3)",
                boxShadow: "0 0 16px rgba(160,80,255,0.15)",
                transform: "rotateX(65deg) rotateY(25deg)",
              }}
              animate={{ rotateZ: [360, 0] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
            />
            {/* Ring 3 — outer blue thin */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: "96%", height: "96%",
                border: "0.5px solid rgba(0, 150, 255, 0.2)",
                transform: "rotateX(80deg) rotateZ(45deg)",
              }}
              animate={{ rotateZ: [45, 405] }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            />
            {/* Orbital dot on ring 1 */}
            <motion.div
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: "radial-gradient(circle, #00eeff, #0080ff)",
                boxShadow: "0 0 10px #00eeff, 0 0 20px #0080ff",
                top: "11%",
                left: "50%",
                transformOrigin: "0 0",
              }}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {/* Stat Cards — floating around globe */}
          {/* Top Left */}
          <motion.div
            className="absolute top-[8%] left-[2%] z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <StatCard stat={STATS[0]} />
          </motion.div>
          {/* Top Right */}
          <motion.div
            className="absolute top-[8%] right-[2%] z-20"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <StatCard stat={STATS[1]} />
          </motion.div>
          {/* Bottom Left */}
          <motion.div
            className="absolute bottom-[10%] left-[2%] z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, duration: 0.8 }}
          >
            <StatCard stat={STATS[2]} />
          </motion.div>
          {/* Bottom Right */}
          <motion.div
            className="absolute bottom-[10%] right-[2%] z-20"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <StatCard stat={STATS[3]} />
          </motion.div>
        </div>

        {/* Bottom Info Panel */}
        <motion.div
          className="w-full mt-4 mx-auto max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9 }}
        >
          <div
            className="rounded-2xl border border-border p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
            style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(20px)", boxShadow: "0 8px 40px rgba(37,99,235,0.12), inset 0 1px 0 rgba(255,255,255,0.9)" }}
          >
            <div className="flex-1">
              <h1 className="text-xl md:text-2xl font-bold text-foreground leading-snug mb-2">
                A Web of Peace, Trust and Safety
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                Empowering citizens, governments, businesses and youth through cybersecurity awareness, digital trust and cyber resilience.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <motion.a
                href="#initiatives"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white cursor-pointer"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #0891b2 100%)",
                  boxShadow: "0 4px 20px rgba(37,99,235,0.4)",
                }}
                data-testid="button-explore-initiatives"
              >
                Explore Initiatives
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-foreground cursor-pointer border border-border"
                style={{ background: "rgba(239,246,255,0.7)", backdropFilter: "blur(8px)" }}
                data-testid="button-partner-with-us"
              >
                Partner With Us
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-500 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest font-semibold">Scroll</span>
        <motion.div
          className="w-px h-8 rounded-full"
          style={{ background: "linear-gradient(to bottom, rgba(0,180,255,0.6), transparent)" }}
          animate={{ scaleY: [1, 0.4, 1], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}

function StatCard({ stat }: { stat: typeof STATS[0] }) {
  const Icon = stat.icon;
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className="rounded-xl border border-border px-4 py-3 min-w-[120px]"
      style={{
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(16px)",
        boxShadow: "0 4px 20px rgba(37,99,235,0.1), inset 0 1px 0 rgba(255,255,255,1)",
      }}
      data-testid={`stat-card-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-3.5 h-3.5 text-primary" />
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">{stat.label}</span>
      </div>
      <div
        className="text-2xl font-bold"
        style={{ background: "linear-gradient(135deg, #1d4ed8, #0891b2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
      >
        {stat.value}
      </div>
    </motion.div>
  );
}
