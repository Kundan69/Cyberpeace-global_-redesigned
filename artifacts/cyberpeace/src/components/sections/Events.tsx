import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Events() {
  const events = [
    {
      title: "Global Cybersecurity Summit 2025",
      date: "March 15-17, 2025",
      location: "Geneva, Switzerland",
      type: "Conference",
      status: "upcoming"
    },
    {
      title: "Digital Trust Forum",
      date: "May 22, 2025",
      location: "Virtual Event",
      type: "Forum",
      status: "upcoming"
    },
    {
      title: "Youth Cyber Olympiad Finals",
      date: "August 10, 2025",
      location: "Singapore",
      type: "Competition",
      status: "upcoming"
    },
    {
      title: "AI Safety Workshop",
      date: "December 5, 2024",
      location: "London, UK",
      type: "Workshop",
      status: "past"
    }
  ];

  return (
    <section id="events" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">Events & Gatherings</h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground">Convene. Collaborate. Protect.</h3>
          </div>
          <Button variant="outline" className="border-border text-foreground hover:bg-primary/5">
            Full Calendar
          </Button>
        </div>

        <div className="relative border-l border-border ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {events.map((evt, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className={`absolute -left-[41px] md:-left-[57px] top-1.5 w-5 h-5 rounded-full border-4 border-background ${evt.status === 'upcoming' ? 'bg-primary' : 'bg-muted-foreground'}`} />
              
              <div className={`p-6 md:p-8 rounded-2xl border transition-colors flex flex-col md:flex-row gap-6 justify-between items-start md:items-center ${
                evt.status === 'upcoming' 
                  ? 'bg-card border-border hover:border-primary/50' 
                  : 'bg-background border-border opacity-60'
              }`}>
                <div className="space-y-4 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-primary/5 text-foreground">
                      {evt.type}
                    </span>
                    {evt.status === 'upcoming' && (
                      <span className="text-xs font-semibold text-primary animate-pulse">Registration Open</span>
                    )}
                  </div>
                  
                  <h4 className="text-2xl font-display font-bold text-foreground">{evt.title}</h4>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" /> {evt.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {evt.location}
                    </div>
                  </div>
                </div>

                {evt.status === 'upcoming' ? (
                  <Button className="w-full md:w-auto bg-primary hover:bg-primary/90">
                    Register Now
                  </Button>
                ) : (
                  <Button variant="outline" className="w-full md:w-auto border-border hover:bg-primary/5 text-foreground">
                    View Recap
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}