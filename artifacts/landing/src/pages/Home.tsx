import { useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { SocialProof } from "@/components/sections/SocialProof";
import { Features } from "@/components/sections/Features";
import { InteractiveQuiz } from "@/components/sections/InteractiveQuiz";
import { Testimonials } from "@/components/sections/Testimonials";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ReportPreview } from "@/components/sections/ReportPreview";
import { Team } from "@/components/sections/Team";

export default function Home() {
  useEffect(() => {
    document.title = "Aurora | Auditoría Web IA";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'El agente IA que audita tu sitio web y encuentra tus fugas de conversión en 3 minutos.');
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <SocialProof />
        <HowItWorks />
        <Features />
        <ReportPreview />
        <InteractiveQuiz />
        <Testimonials />
        <Team />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
