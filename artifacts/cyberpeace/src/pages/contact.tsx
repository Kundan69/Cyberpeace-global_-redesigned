import { motion } from "framer-motion";
import { PageLayout } from "@/components/layout/PageLayout";
import { MapPin, Mail, Phone, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function ContactPage() {
  return (
    <PageLayout>
      <section className="pt-32 pb-20 bg-[#050816] relative border-b border-white/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* Left: Form */}
              <div>
                <h1 className="text-5xl font-display font-black text-white mb-6">
                  Initiate <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Contact</span>
                </h1>
                <p className="text-lg text-white/60 mb-10">
                  Ready to secure your enterprise infrastructure or partner on global policy? Establish a secure channel with our team.
                </p>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/80">Full Name</label>
                      <Input placeholder="John Doe" className="bg-[#0A1025] border-white/10 h-14 rounded-xl text-white focus-visible:ring-primary" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-white/80">Organization Email</label>
                      <Input placeholder="john@company.com" type="email" className="bg-[#0A1025] border-white/10 h-14 rounded-xl text-white focus-visible:ring-primary" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/80">Inquiry Type</label>
                    <select className="w-full bg-[#0A1025] border border-white/10 h-14 rounded-xl text-white focus:ring-2 focus:ring-primary px-3 outline-none appearance-none">
                      <option>Enterprise Security Partnership</option>
                      <option>Policy & Research Collaboration</option>
                      <option>Media & Press</option>
                      <option>General Inquiry</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-white/80">Message</label>
                    <Textarea placeholder="Detail your operational requirements..." className="bg-[#0A1025] border-white/10 min-h-[150px] rounded-xl text-white focus-visible:ring-primary resize-none" />
                  </div>
                  <Button className="w-full bg-gradient-to-r from-primary to-secondary text-[#050816] font-bold h-14 rounded-xl text-lg hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all">
                    Transmit Message
                  </Button>
                </form>
              </div>

              {/* Right: Info */}
              <div className="lg:pt-20">
                <div className="bg-[#0A1025] border border-white/10 rounded-3xl p-8 md:p-12">
                  <h3 className="text-2xl font-bold text-white mb-8">Global Command Centers</h3>
                  
                  <div className="space-y-8">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0"><MapPin className="w-5 h-5" /></div>
                      <div>
                        <h4 className="font-bold text-white text-lg">Geneva (HQ)</h4>
                        <p className="text-white/50">1204 Geneva, Switzerland<br/>Global Policy Operations</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary shrink-0"><MapPin className="w-5 h-5" /></div>
                      <div>
                        <h4 className="font-bold text-white text-lg">Singapore</h4>
                        <p className="text-white/50">Marina Bay Financial Centre<br/>APAC Threat Intel Hub</p>
                      </div>
                    </div>
                  </div>

                  <div className="my-10 h-px w-full bg-white/10" />

                  <div className="space-y-4">
                    <a href="mailto:secure@cyberpeace.global" className="flex items-center gap-4 text-white/70 hover:text-primary transition-colors group">
                      <Mail className="w-5 h-5" /> 
                      <span className="font-medium group-hover:underline">secure@cyberpeace.global</span>
                    </a>
                    <a href="tel:+410000000" className="flex items-center gap-4 text-white/70 hover:text-primary transition-colors group">
                      <Phone className="w-5 h-5" /> 
                      <span className="font-medium group-hover:underline">+41 22 000 00 00</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-[#0A1025]">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-black text-white">Clearance Protocol FAQ</h2>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1" className="border-white/10">
              <AccordionTrigger className="text-white hover:text-primary text-lg">What tier of organizations do you partner with?</AccordionTrigger>
              <AccordionContent className="text-white/60 text-base">
                We engage primarily with Fortune 500 enterprises, national government bodies, and recognized international NGOs. Our infrastructure is designed for high-scale, high-stakes deployments.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2" className="border-white/10">
              <AccordionTrigger className="text-white hover:text-primary text-lg">How is threat telemetry shared?</AccordionTrigger>
              <AccordionContent className="text-white/60 text-base">
                Partners gain access to our secure, decentralized Threat Intel Exchange. Data is anonymized and transmitted in real-time using quantum-resistant encryption protocols.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-white/10">
              <AccordionTrigger className="text-white hover:text-primary text-lg">Do you provide direct incident response?</AccordionTrigger>
              <AccordionContent className="text-white/60 text-base">
                Yes, for our Tier 1 enterprise and government partners, we maintain a 24/7 rapid response strike team capable of mitigating active breaches and establishing immediate containment protocols.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </PageLayout>
  );
}