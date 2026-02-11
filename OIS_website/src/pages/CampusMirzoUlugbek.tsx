import { Header } from '@/components/Header';
import { Footer } from '@/components/layout/Footer';
import { CampusHero } from '@/components/campus/CampusHero';
import { AtmosphereSection } from '@/components/campus/AtmosphereSection';
import { FacilitiesGallery } from '@/components/campus/FacilitiesGallery';
import { VirtualTourSection } from '@/components/campus/VirtualTourSection';
import { MapSection } from '@/components/campus/MapSection';
import { CampusTourCTA } from '@/components/campus/CampusTourCTA';
import { Heart, Users, TreePine, Clock, BookOpen, Home } from 'lucide-react';

const atmosphereFeatures = [
  {
    icon: Heart,
    title: 'Intimate Community',
    description: 'Our close-knit campus fosters deep relationships between students, teachers, and families — everyone knows your child by name.',
  },
  {
    icon: Clock,
    title: '8 Years of Excellence',
    description: 'As our founding campus, we\'ve refined our approach over 8 years, building traditions and a proven track record of success.',
  },
  {
    icon: Users,
    title: 'Family Atmosphere',
    description: 'Smaller class sizes and a tight-knit community create the warmth and personal attention of a family environment.',
  },
  {
    icon: TreePine,
    title: 'Established Gardens',
    description: 'Mature trees and landscaped gardens provide peaceful outdoor learning spaces cultivated over years.',
  },
  {
    icon: BookOpen,
    title: 'All Age Groups',
    description: 'From Early Years through High School, students grow together in a continuous, supportive learning journey.',
  },
  {
    icon: Home,
    title: 'Heritage & Character',
    description: 'Our original campus carries the soul of Oxbridge — where traditions began and community bonds run deepest.',
  },
];

const facilities = [
  {
    id: 'courtyard',
    name: 'Central Courtyard',
    description: 'The heart of our campus — a shaded gathering space where students of all ages connect, study, and build friendships across grade levels.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
    size: 'wide' as const,
  },
  {
    id: 'classroom',
    name: 'Cozy Classrooms',
    description: 'Bright, warm learning spaces designed for focused attention and personal connection between teachers and students.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600',
  },
  {
    id: 'library',
    name: 'Heritage Library',
    description: 'Our beloved library has grown over 8 years into a treasure trove of 15,000+ volumes across multiple languages.',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',
  },
  {
    id: 'garden',
    name: 'Learning Gardens',
    description: 'Established fruit trees and vegetable beds where students learn biology, responsibility, and patience through hands-on gardening.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600',
    size: 'tall' as const,
  },
  {
    id: 'art',
    name: 'Art Studio',
    description: 'A creative haven filled with student artwork spanning years of expression, imagination, and skill development.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600',
  },
  {
    id: 'science',
    name: 'Science Lab',
    description: 'Well-equipped laboratory supporting experiments and discovery for Primary through High School students.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600',
  },
];

const directions = [
  {
    icon: 'car' as const,
    title: 'By Car',
    description: 'Located in the heart of Mirzo-Ulugbek district with dedicated parent parking. Enter via Buyuk Ipak Yuli Street.',
  },
  {
    icon: 'bus' as const,
    title: 'By Public Transport',
    description: 'Mirzo-Ulugbek metro station is a 10-minute walk. Multiple bus routes stop within 200m of campus.',
  },
];

const CampusMirzoUlugbek = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <CampusHero
        name="Mirzo-Ulugbek Campus"
        tagline="Where it all began. Eight years of nurturing young minds in an intimate, community-centered environment."
        location="Mirzo-Ulugbek District, Tashkent"
        image="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600"
        variant="warm"
        breadcrumb={[
          { label: 'Campus', href: '#' },
          { label: 'Mirzo-Ulugbek', href: '/campus/mirzo-ulugbek' },
        ]}
      />

      <AtmosphereSection
        title="Our Founding Home"
        description="The Mirzo-Ulugbek campus is where the Oxbridge story began. Over 8 years, we've cultivated not just gardens and traditions, but a genuine community where every family is known and every child is cherished. From Early Years through High School, students experience the warmth of a campus built on relationships."
        features={atmosphereFeatures}
        variant="warm"
      />

      <FacilitiesGallery
        title="Our Spaces"
        subtitle="Explore the welcoming environments where our community learns, plays, and grows together."
        facilities={facilities}
      />

      <VirtualTourSection
        title="Experience Our Heritage Campus"
        description="Take a virtual walk through the campus where Oxbridge traditions were born. See our intimate classrooms, established gardens, and community spaces."
        thumbnailImage="https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=1200"
        variant="warm"
      />

      <MapSection
        address="42 Buyuk Ipak Yuli Street, Mirzo-Ulugbek District, Tashkent 100000, Uzbekistan"
        hours="Monday – Friday: 7:30 AM – 6:00 PM"
        directions={directions}
        mapEmbedUrl="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.5!2d69.28!3d41.34!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsMjQwJzI0LjAiTiA2OcKwMTYnNDguMCJF!5e0!3m2!1sen!2s!4v1234567890"
        variant="warm"
      />

      <CampusTourCTA
        campusName="Mirzo-Ulugbek"
        variant="warm"
        phoneNumber="+998 71 234 5678"
      />

      <Footer />
    </div>
  );
};

export default CampusMirzoUlugbek;
