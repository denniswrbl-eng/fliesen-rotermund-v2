import { HeroSection } from "@/components/hero/HeroSection";
import { TrustStrip } from "@/components/trust-strip/TrustStrip";
import { HeritageTimeline } from "@/components/heritage/HeritageTimeline";
import { Guarantees } from "@/components/guarantees/Guarantees";
import { Services } from "@/components/services/Services";
import { Showroom } from "@/components/showroom/Showroom";
import { BeforeAfter } from "@/components/before-after/BeforeAfter";
import { Team } from "@/components/team/Team";
import { Pricing } from "@/components/pricing/Pricing";
import { Reviews } from "@/components/reviews/Reviews";
import { ContactForm } from "@/components/form/ContactForm";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <HeritageTimeline />
      <Guarantees />
      <Services />
      <Showroom />
      <BeforeAfter />
      <Team />
      <Pricing />
      <Reviews />
      <ContactForm />
    </>
  );
}
