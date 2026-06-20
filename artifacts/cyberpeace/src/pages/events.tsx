import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { Calendar, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const upcomingEvents = [
  { id: 1, title: "Global Cyber Policy Summit", date: "Nov 15-17, 2024", location: "Geneva, Switzerland", type: "Conference", desc: "A high-level assembly of international policymakers drafting cross-border data protection protocols." },
  { id: 2, title: "Zero-Trust Enterprise Workshop", date: "Dec 05, 2024", location: "Virtual", type: "Workshop", desc: "Technical deep-dive into implementing zero-trust architectures in legacy environments." },
  { id: 3, title: "Threat Intel Symposium", date: "Jan 20, 2025", location: "Singapore", type: "Symposium", desc: "Sharing regional threat telemetry and forecasting APT behaviors for Q1 2025." },
];

export default function EventsPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-20 bg-[#050816] relative border-b border-white/5">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="text-5xl md:text-7xl font-display font-black text-white mb-6">
              Operations & <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Events</span>
            </h1>
            <p className="text-xl text-white/60">
              Join us at the forefront of digital security. Participate in global summits, technical workshops, and policy briefings.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-[#0A1025]">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-display font-black text-white">Upcoming Schedule</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="border-white/20 text-white">List</Button>
              <Button variant="ghost" size="sm" className="text-white/50">Calendar</Button>
            </div>
          </div>

          <div className="space-y-6">
            {upcomingEvents.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 md:p-8 rounded-2xl bg-[#050816] border border-white/10 hover:border-primary/40 transition-colors flex flex-col md:flex-row gap-8 group"
              >
                {/* Date Block */}
                <div className="shrink-0 md:w-48 flex flex-col justify-center">
                  <div className="text-sm font-bold text-primary tracking-widest uppercase mb-2">{event.type}</div>
                  <div className="text-2xl font-black text-white">{event.date.split(',')[0]}</div>
                  <div className="text-white/50">{event.date.split(',')[1]}</div>
                </div>

                {/* Content */}
                <div className="flex-1 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                  <p className="text-white/60 mb-6">{event.desc}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-white/50">
                    <div className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {event.location}</div>
                    <div className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 09:00 AM EST</div>
                  </div>
                </div>

                {/* Action */}
                <div className="shrink-0 flex items-center justify-start md:justify-end">
                  <Button className="bg-white/10 hover:bg-primary hover:text-[#050816] text-white rounded-xl gap-2 w-full md:w-auto">
                    Register <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}