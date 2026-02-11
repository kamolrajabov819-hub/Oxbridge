import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { StatsSection } from '@/components/StatsSection';
import { GrowthJourney } from '@/components/journey/GrowthJourney';
import { StudentVoicesSection } from '@/components/audio/StudentVoicesSection';
import { WorriesSection } from '@/components/worries/WorriesSection';
import { CampusPreview } from '@/components/campus/CampusPreview';
import { FinalCTA } from '@/components/cta/FinalCTA';
import { Footer } from '@/components/layout/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <StatsSection />
        <div id="journey">
          <GrowthJourney />
        </div>
        <StudentVoicesSection />
        <WorriesSection />
        <CampusPreview />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
