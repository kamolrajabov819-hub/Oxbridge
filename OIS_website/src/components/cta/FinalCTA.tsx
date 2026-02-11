 import { motion } from 'framer-motion';
 import { FadeIn } from '@/components/animations/FadeIn';
 import { Calendar, Phone, Mail, MessageCircle } from 'lucide-react';
 
 const secondaryOptions = [
   {
     icon: Phone,
     label: 'Call Admissions',
     description: 'Speak directly with our team',
     href: 'tel:+998712345678',
   },
   {
     icon: Mail,
     label: 'Email Us',
     description: 'Get answers within 24 hours',
     href: 'mailto:admissions@oxbridge.uz',
   },
   {
     icon: MessageCircle,
     label: 'WhatsApp',
     description: 'Quick questions? Chat with us',
     href: 'https://wa.me/998901234567',
   },
 ];
 
 export const FinalCTA = () => {
   return (
     <section className="py-20 md:py-28 bg-primary relative overflow-hidden">
       {/* Background decoration */}
       <div className="absolute inset-0 opacity-10">
         <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
         <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-secondary rounded-full blur-3xl" />
       </div>
       
       <div className="container max-w-4xl mx-auto px-4 relative z-10">
         {/* Main CTA Content */}
         <FadeIn className="text-center mb-12">
           <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-primary-foreground mb-4 leading-tight">
             Your Child's Journey<br className="hidden sm:block" /> Starts with a Conversation
           </h2>
           <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto leading-relaxed mb-8">
             Every family is unique. Schedule a campus tour to see how Oxbridge 
             can nurture your child's individual path to success.
           </p>
           
           {/* Primary CTA */}
           <motion.a
             href="/book-tour"
             className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-xl shadow-elevated hover:shadow-lg transition-all duration-300"
             whileHover={{ scale: 1.02, y: -2 }}
             whileTap={{ scale: 0.98 }}
           >
             <Calendar className="w-5 h-5" />
             Book a Campus Tour
           </motion.a>
           
           <p className="text-primary-foreground/60 text-sm mt-4">
             Available weekdays • Personalized family tours • No commitment
           </p>
         </FadeIn>
 
         {/* Divider */}
         <div className="flex items-center gap-4 mb-10">
           <div className="flex-1 h-px bg-primary-foreground/20" />
           <span className="text-primary-foreground/50 text-sm">or reach out directly</span>
           <div className="flex-1 h-px bg-primary-foreground/20" />
         </div>
 
         {/* Secondary Options */}
         <FadeIn delay={0.2}>
           <div className="grid sm:grid-cols-3 gap-4">
             {secondaryOptions.map((option, index) => (
               <motion.a
                 key={option.label}
                 href={option.href}
                 className="group flex flex-col items-center p-6 rounded-xl bg-primary-foreground/5 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300"
                 whileHover={{ y: -2 }}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 + index * 0.1 }}
               >
                 <option.icon className="w-6 h-6 text-accent mb-3" />
                 <span className="text-primary-foreground font-medium mb-1">
                   {option.label}
                 </span>
                 <span className="text-primary-foreground/60 text-sm text-center">
                   {option.description}
                 </span>
               </motion.a>
             ))}
           </div>
         </FadeIn>
       </div>
     </section>
   );
 };