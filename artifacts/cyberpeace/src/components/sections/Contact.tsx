import { Mail, MapPin, Twitter, Linkedin, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">Get in Touch</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Partner with us, request resources, or inquire about our initiatives. Our global team is ready to assist.
            </p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-foreground/70">Full Name</Label>
                  <Input id="name" placeholder="Jane Doe" className="bg-card border-border text-foreground focus-visible:ring-primary h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground/70">Email Address</Label>
                  <Input id="email" type="email" placeholder="jane@example.com" className="bg-card border-border text-foreground focus-visible:ring-primary h-12" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-foreground/70">Subject</Label>
                <Input id="subject" placeholder="Partnership Inquiry" className="bg-card border-border text-foreground focus-visible:ring-primary h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-foreground/70">Message</Label>
                <Textarea id="message" placeholder="How can we collaborate?" className="bg-card border-border text-foreground focus-visible:ring-primary min-h-[150px] resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 h-12 text-base">
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info & Map */}
          <div className="space-y-12 lg:mt-8">
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-foreground border-b border-border pb-4">Global Headquarters</h4>
                <div className="flex gap-4 items-start text-muted-foreground">
                  <MapPin className="w-5 h-5 shrink-0 text-cyan-400 mt-1" />
                  <div>
                    <p className="font-medium text-foreground mb-1">Geneva, Switzerland</p>
                    <p className="text-sm">Avenue de la Paix 14<br/>1202 Genève</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <h4 className="text-lg font-bold text-foreground border-b border-border pb-4">Connect</h4>
                <div className="flex gap-4 items-center text-muted-foreground">
                  <Mail className="w-5 h-5 shrink-0 text-cyan-400" />
                  <p className="font-medium text-foreground">contact@cyberpeace.global</p>
                </div>
                <div className="flex gap-4 mt-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-primary hover:border-primary transition-colors">
                    <Twitter className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-primary hover:border-primary transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-foreground hover:bg-primary hover:border-primary transition-colors">
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* ASCII Map Placeholder */}
            <div className="w-full h-64 bg-card rounded-2xl border border-border relative overflow-hidden flex items-center justify-center text-muted-foreground/30 font-mono text-[8px] leading-[8px] select-none p-4">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
              <pre className="whitespace-pre">
{`        .::::.                 ..:::..
      .::::::::.             .:::::::::.
     :::::::::::            ::::::::::::.
     :::::::::::            :::::::::::::
      :::::::::              :::::::::::
       :::::::                :::::::::
         :::                    :::::
          :                       :`}
              </pre>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary/20 rounded-full flex items-center justify-center z-20">
                <div className="w-1.5 h-1.5 bg-primary rounded-full animate-ping" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}