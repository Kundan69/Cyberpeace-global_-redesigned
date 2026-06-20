import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { ImpactStats } from "@/components/sections/ImpactStats";
import { About } from "@/components/sections/About";
import { Initiatives } from "@/components/sections/Initiatives";
import { Programs } from "@/components/sections/Programs";
import { Research } from "@/components/sections/Research";
import { Events } from "@/components/sections/Events";
import { Partners } from "@/components/sections/Partners";
import { Testimonials } from "@/components/sections/Testimonials";
import { ResourceHub } from "@/components/sections/ResourceHub";
import { News } from "@/components/sections/News";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans antialiased selection:bg-primary/30 selection:text-primary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <ImpactStats />
        <About />
        <Initiatives />
        <Programs />
        <Research />
        <Events />
        <Partners />
        <Testimonials />
        <ResourceHub />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}