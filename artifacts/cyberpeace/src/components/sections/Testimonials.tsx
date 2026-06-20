import { Quote } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export function Testimonials() {
  const testimonials = [
    {
      quote: "CyberPeace Global has fundamentally changed how we approach digital infrastructure protection at a state level. Their policy frameworks are now standard practice.",
      author: "Minister E. Vance",
      title: "Dept. of Digital Affairs",
      initials: "EV"
    },
    {
      quote: "The capacity building programs have trained thousands of our students in critical cyber defense, bridging a massive skills gap in the industry.",
      author: "Prof. Sarah Chen",
      title: "Stanford University",
      initials: "SC"
    },
    {
      quote: "As threats evolve, CyberPeace provides the neutral, authoritative ground where private sector and governments can actually collaborate effectively.",
      author: "Marcus Thorne",
      title: "CTO, GlobalTech",
      initials: "MT"
    },
    {
      quote: "The digital literacy campaigns gave our community the tools to protect themselves online. The impact on grassroots safety has been immeasurable.",
      author: "Amira Hassan",
      title: "Digital Rights Activist",
      initials: "AH"
    }
  ];

  return (
    <section className="py-32 relative bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Voices of Impact</h2>
        </div>

        <div className="max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((test, index) => (
                <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/2">
                  <div className="p-8 rounded-3xl bg-background border border-border h-full flex flex-col">
                    <Quote className="w-10 h-10 text-primary/40 mb-6" />
                    <p className="text-lg md:text-xl text-foreground/90 leading-relaxed mb-8 flex-1">
                      "{test.quote}"
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-lg">
                        {test.initials}
                      </div>
                      <div>
                        <div className="text-white font-bold">{test.author}</div>
                        <div className="text-sm text-muted-foreground">{test.title}</div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-4 mt-8">
              <CarouselPrevious className="relative inset-0 translate-y-0 h-12 w-12 bg-card border-border text-foreground hover:bg-primary/10 hover:text-primary" />
              <CarouselNext className="relative inset-0 translate-y-0 h-12 w-12 bg-card border-border text-foreground hover:bg-primary/10 hover:text-primary" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}