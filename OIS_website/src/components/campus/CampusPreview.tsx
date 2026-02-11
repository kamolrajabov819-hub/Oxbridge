 import { motion } from 'framer-motion';
 import { FadeIn } from '@/components/animations/FadeIn';
 import { MapPin, ArrowRight } from 'lucide-react';
 
 interface CampusCardProps {
   name: string;
   location: string;
   description: string;
   features: string[];
   variant: 'warm' | 'cool';
   href: string;
   index: number;
 }
 
 const CampusCard = ({ name, location, description, features, variant, href, index }: CampusCardProps) => {
   const isWarm = variant === 'warm';
   
   return (
     <FadeIn delay={index * 0.15} direction={index === 0 ? 'left' : 'right'}>
       <motion.a
         href={href}
         className={`
           group block relative overflow-hidden rounded-2xl p-8 md:p-10
           transition-all duration-500 cursor-pointer
           ${isWarm 
             ? 'bg-gradient-to-br from-journey-early-light via-secondary to-journey-primary-light' 
             : 'bg-gradient-to-br from-journey-high-light via-secondary to-pathway-ib-light'
           }
         `}
         whileHover={{ y: -4 }}
         transition={{ duration: 0.3 }}
       >
         {/* Decorative accent */}
         <div 
           className={`
             absolute top-0 left-0 w-full h-1
             ${isWarm 
               ? 'bg-gradient-to-r from-journey-early via-journey-primary to-accent' 
               : 'bg-gradient-to-r from-pathway-ib via-journey-high to-primary'
             }
           `}
         />
         
         {/* Location badge */}
         <div className="flex items-center gap-2 mb-4">
           <MapPin className={`w-4 h-4 ${isWarm ? 'text-journey-early' : 'text-pathway-ib'}`} />
           <span className="text-sm font-medium text-muted-foreground">{location}</span>
         </div>
         
         {/* Campus name */}
         <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-3 group-hover:text-primary transition-colors">
           {name}
         </h3>
         
         {/* Description */}
         <p className="text-muted-foreground leading-relaxed mb-6">
           {description}
         </p>
         
         {/* Features */}
         <ul className="space-y-2 mb-8">
           {features.map((feature, i) => (
             <li key={i} className="flex items-center gap-2 text-sm text-foreground/80">
               <span className={`w-1.5 h-1.5 rounded-full ${isWarm ? 'bg-journey-early' : 'bg-pathway-ib'}`} />
               {feature}
             </li>
           ))}
         </ul>
         
         {/* CTA */}
         <div className={`
           inline-flex items-center gap-2 text-sm font-medium
           ${isWarm ? 'text-journey-early' : 'text-pathway-ib'}
           group-hover:gap-3 transition-all duration-300
         `}>
           Explore Campus
           <ArrowRight className="w-4 h-4" />
         </div>
         
         {/* Hover glow effect */}
         <div 
           className={`
             absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none
             ${isWarm 
               ? 'bg-gradient-to-t from-journey-early/5 to-transparent' 
               : 'bg-gradient-to-t from-pathway-ib/5 to-transparent'
             }
           `}
         />
       </motion.a>
     </FadeIn>
   );
 };
 
 export const CampusPreview = () => {
   const campuses = [
     {
       name: 'Early Years Campus',
       location: 'Tashkent, Chilanzar District',
       description: 'A nurturing space designed for discovery, where our youngest learners build foundations through play, wonder, and guided exploration.',
       features: [
         'Purpose-built learning spaces',
         'Outdoor discovery gardens',
         'Safe, secure environment',
         'Ages 2-6 focused facilities'
       ],
       variant: 'warm' as const,
       href: '/campus/early-years'
     },
     {
       name: 'Main Campus',
       location: 'Tashkent, Mirzo Ulugbek District',
       description: 'A dynamic learning environment where primary and secondary students thrive, with world-class facilities for academics, arts, and athletics.',
       features: [
         'Modern science laboratories',
         'Performing arts center',
         'Sports complex & pool',
         'Innovation & maker spaces'
       ],
       variant: 'cool' as const,
       href: '/campus/main'
     }
   ];
 
   return (
     <section className="py-20 md:py-28 bg-background">
       <div className="container max-w-5xl mx-auto px-4">
         {/* Section Header */}
         <FadeIn className="text-center mb-12 md:mb-16">
           <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
             Our Spaces
           </span>
           <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
             Two Campuses, One Vision
           </h2>
           <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
             Purpose-built environments where every corner inspires learning, 
             creativity, and growth.
           </p>
         </FadeIn>
 
         {/* Campus Cards Grid */}
         <div className="grid md:grid-cols-2 gap-6 md:gap-8">
           {campuses.map((campus, index) => (
             <CampusCard key={campus.name} {...campus} index={index} />
           ))}
         </div>
 
         {/* Virtual Tour CTA */}
         <FadeIn delay={0.3} className="mt-12 text-center">
           <p className="text-muted-foreground mb-4">
             Can't visit in person?
           </p>
           <a
             href="/virtual-tour"
             className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border bg-card text-foreground font-medium hover:bg-secondary/50 transition-colors"
           >
             Take a Virtual Tour
             <ArrowRight className="w-4 h-4" />
           </a>
         </FadeIn>
       </div>
     </section>
   );
 };