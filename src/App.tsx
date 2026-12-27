import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { CourseIntro } from './components/CourseIntro';
import { CurriculumSection } from './components/CurriculumSection';
import { FeaturesSection } from './components/FeaturesSection';
import { WhoCanJoinSection } from './components/WhoCanJoinSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { EnrollmentModal } from './components/EnrollmentModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);

  const openEnrollModal = () => setIsEnrollOpen(true);
  const closeEnrollModal = () => setIsEnrollOpen(false);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0F172A]">
      <main>
        <HeroSection onEnrollClick={openEnrollModal} />
        <CourseIntro />
        <CurriculumSection />
        <FeaturesSection />
        <WhoCanJoinSection />
        <TestimonialsSection />
        <PricingSection onEnrollClick={openEnrollModal} />
        <FaqSection />
        <CtaSection onEnrollClick={openEnrollModal} />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppFloat />
      <EnrollmentModal isOpen={isEnrollOpen} onClose={closeEnrollModal} />
    </div>
  );
}
