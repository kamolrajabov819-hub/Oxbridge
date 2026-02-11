import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { CampusHero } from '@/components/campus/CampusHero';
import { AtmosphereSection } from '@/components/campus/AtmosphereSection';
import { FacilitiesGallery } from '@/components/campus/FacilitiesGallery';
import { VirtualTourSection } from '@/components/campus/VirtualTourSection';
import { MapSection } from '@/components/campus/MapSection';
import { CampusTourCTA } from '@/components/campus/CampusTourCTA';
import { Sparkles, Building2, Globe, Rocket, Laptop, Trophy } from 'lucide-react';

const atmosphereFeatures = [
  {
    icon: Building2,
    title: 'Largest in Uzbekistan',
    description: 'Our expansive new campus is the largest international school facility in the country, purpose-built for 21st-century education.',
  },
  {
    icon: Sparkles,
    title: 'State-of-the-Art Facilities',
    description: 'Brand new science labs, technology centers, performing arts theater, and sports complex — all designed to the highest standards.',
  },
  {
    icon: Globe,
    title: 'Future-Forward Vision',
    description: 'Every space is designed with tomorrow in mind, preparing students for a rapidly evolving global landscape.',
  },
  {
    icon: Rocket,
    title: 'Innovation Hub',
    description: 'Dedicated makerspaces, robotics labs, and coding stations where students bring their boldest ideas to life.',
  },
  {
    icon: Laptop,
    title: 'All Age Groups',
    description: 'From Early Years through High School, students have access to world-class facilities at every stage of their journey.',
  },
  {
    icon: Trophy,
    title: 'Championship Athletics',
    description: 'Olympic-standard sports facilities support competitive athletics and physical development programs.',
  },
];

const facilities = [
  {
    id: 'atrium',
    name: 'Grand Atrium',
    description: 'A stunning four-story central space flooded with natural light, serving as the social and academic heart of campus with flexible learning zones.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
    size: 'wide' as const,
  },
  {
    id: 'science-complex',
    name: 'Science Complex',
    description: 'Six fully-equipped laboratories for Biology, Chemistry, Physics, and Environmental Science with research-grade equipment.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600',
  },
  {
    id: 'theater',
    name: 'Performing Arts Center',
    description: 'A 500-seat professional theater with orchestra pit, fly system, and recording studio for music and drama productions.',
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=600',
  },
  {
    id: 'sports',
    name: 'Athletic Complex',
    description: 'Olympic swimming pool, indoor courts, full-sized football pitch, running track, and fitness center rivaling university facilities.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
    size: 'tall' as const,
  },
  {
    id: 'library',
    name: 'Learning Resource Center',
    description: 'A modern three-floor library with 30,000+ volumes, digital research stations, group study pods, and silent reading areas.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600',
  },
  {
    id: 'innovation',
    name: 'Innovation Lab',
    description: '3D printers, laser cutters, robotics kits, VR stations, and coding workstations for hands-on technology education.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=600',
  },
  {
    id: 'early-years',
    name: 'Early Years Wing',
    description: 'A dedicated, secure wing with age-appropriate play areas, sensory rooms, and outdoor gardens designed for our youngest learners.',
    image: 'https://images.unsplash.com/photo-1576506295286-5cda18df43e7?w=600',
  },
  {
    id: 'cafeteria',
    name: 'Dining Hall',
    description: 'A modern cafeteria serving fresh, nutritious meals daily with options for all dietary requirements and outdoor terrace seating.',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?w=600',
  },
];

const directions = [
  {
    icon: 'car' as const,
    title: 'By Car',
    description: 'Located on Yashnobod Street with ample visitor and staff parking. Main entrance via the north gate with security check-in.',
  },
  {
    icon: 'bus' as const,
    title: 'By Public Transport',
    description: 'Direct bus connections from city center. The new Yashnobod metro extension (opening 2025) will provide direct access.',
  },
];

const CampusYashnobod = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <CampusHero
        name="Yashnobod Campus"
        tagline="The future of education in Uzbekistan. The largest, most advanced international school campus in the country."
        location="Yashnobod District, Tashkent"
        image="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600"
        variant="cool"
        breadcrumb={[
          { label: 'Campus', href: '#' },
          { label: 'Yashnobod', href: '/campus/yashnobod' },
        ]}
      />

      <AtmosphereSection
        title="Built for Tomorrow"
        description="The Yashnobod campus represents our boldest vision for education. As the largest international school facility in Uzbekistan, we've created a purpose-built environment where students from Early Years through High School have access to world-class resources. Every detail — from the architecture to the technology — is designed to inspire and prepare students for an extraordinary future."
        features={atmosphereFeatures}
        variant="cool"
      />

      <FacilitiesGallery
        title="World-Class Facilities"
        subtitle="Explore the spaces where innovation, creativity, and excellence come together."
        facilities={facilities}
      />

      <VirtualTourSection
        title="Tour Our New Campus"
        description="Experience the scale and quality of our Yashnobod campus in immersive 360°. Explore our athletic facilities, innovation labs, and learning spaces."
        thumbnailImage="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200"
        variant="cool"
      />

      <MapSection
        address="156 Yashnobod Street, Yashnobod District, Tashkent 100204, Uzbekistan"
        hours="Monday – Friday: 7:00 AM – 6:00 PM | Saturday: 8:00 AM – 1:00 PM (Office only)"
        directions={directions}
        mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.5!2d69.32!3d41.28!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE2JzQ4LjAiTiA2OcKwMTknMTIuMCJF!5e0!3m2!1sen!2s!4v1234567890"
        variant="cool"
      />

      <CampusTourCTA
        campusName="Yashnobod"
        variant="cool"
        phoneNumber="+998 71 234 9876"
      />

      <Footer />
    </div>
  );
};

export default CampusYashnobod;
