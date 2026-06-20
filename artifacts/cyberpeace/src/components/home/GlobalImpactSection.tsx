import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "leaflet/dist/leaflet.css";

const IMPACT_MARKERS = [
  { lat: 51.505, lng: -0.09, city: "London", stat: "250+ Campaigns" },
  { lat: 40.7128, lng: -74.006, city: "New York", stat: "180+ Partners" },
  { lat: 19.076, lng: 72.877, city: "Mumbai", stat: "2M+ Reached" },
  { lat: -23.55, lng: -46.633, city: "São Paulo", stat: "500K Educated" },
  { lat: 35.6762, lng: 139.6503, city: "Tokyo", stat: "300+ Events" },
  { lat: 1.3521, lng: 103.8198, city: "Singapore", stat: "APAC Hub" },
  { lat: 48.8566, lng: 2.3522, city: "Paris", stat: "EU Policy Lead" },
  { lat: -33.8688, lng: 151.2093, city: "Sydney", stat: "AUS Operations" },
  { lat: 55.7558, lng: 37.6173, city: "Moscow", stat: "CIS Programs" },
  { lat: 30.0444, lng: 31.2357, city: "Cairo", stat: "Africa Hub" },
  { lat: -1.2921, lng: 36.8219, city: "Nairobi", stat: "East Africa" },
  { lat: 25.2048, lng: 55.2708, city: "Dubai", stat: "MENA Operations" },
];

const STATS = [
  { value: "50+", label: "Countries" },
  { value: "10M+", label: "People Reached" },
  { value: "1000+", label: "Campaigns" },
  { value: "500+", label: "Partners" },
];

export function GlobalImpactSection() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    let L: any;
    import("leaflet").then((leaflet) => {
      L = leaflet.default;

      const map = L.map(mapRef.current!, {
        center: [20, 10],
        zoom: 2,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: false,
        dragging: true,
        minZoom: 2,
        maxZoom: 6,
      });

      mapInstanceRef.current = map;

      L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
        { maxZoom: 19 }
      ).addTo(map);

      const pulseIcon = (color: string) =>
        L.divIcon({
          className: "",
          html: `<div style="position:relative;width:20px;height:20px">
            <div style="position:absolute;inset:0;background:${color};border-radius:50%;opacity:0.9;box-shadow:0 0 12px ${color}"></div>
            <div style="position:absolute;inset:-6px;background:${color};border-radius:50%;opacity:0.2;animation:ping 1.5s cubic-bezier(0,0,0.2,1) infinite"></div>
          </div>`,
          iconSize: [20, 20],
          iconAnchor: [10, 10],
        });

      IMPACT_MARKERS.forEach(({ lat, lng, city, stat }) => {
        const marker = L.marker([lat, lng], { icon: pulseIcon("#00D4FF") }).addTo(map);
        marker.bindPopup(
          `<div style="background:#0A1025;border:1px solid rgba(0,212,255,0.3);border-radius:8px;padding:10px 14px;color:#fff;min-width:140px">
            <div style="font-weight:700;color:#00D4FF;margin-bottom:2px">${city}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.6)">${stat}</div>
          </div>`,
          { className: "cyber-popup", closeButton: false }
        );
      });

      map.attributionControl?.remove();
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <section className="py-32 bg-[#050816] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-primary mb-4 block">Global Presence</span>
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-6">
            Global Reach,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Local Impact
            </span>
          </h2>
          <p className="text-white/50 text-lg">
            Operating across 50+ countries, we deliver cybersecurity awareness where it matters most.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10"
        >
          {STATS.map((s, i) => (
            <div key={i} className="text-center bg-[#0A1025]/60 border border-white/5 rounded-2xl py-5 px-4">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-1">{s.value}</div>
              <div className="text-sm text-white/50">{s.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Leaflet Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(0,212,255,0.05)]"
          style={{ height: "500px" }}
        >
          <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
          <div className="absolute bottom-4 right-4 text-white/20 text-xs font-mono">
            © OpenStreetMap / CartoDB
          </div>
        </motion.div>
      </div>

      <style>{`
        .cyber-popup .leaflet-popup-content-wrapper {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
        .cyber-popup .leaflet-popup-tip { display: none; }
        .cyber-popup .leaflet-popup-content { margin: 0; }
        @keyframes ping {
          75%, 100% { transform: scale(2.5); opacity: 0; }
        }
      `}</style>
    </section>
  );
}
