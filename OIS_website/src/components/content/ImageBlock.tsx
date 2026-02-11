import { motion } from 'framer-motion';
import { FadeIn } from '@/components/animations/FadeIn';
import { AspectRatio } from '@/components/ui/aspect-ratio';

interface ImageBlockProps {
  src: string;
  alt: string;
  caption?: string;
  layout?: 'full' | 'left' | 'right';
  aspectRatio?: number;
}

export const ImageBlock = ({ 
  src, 
  alt, 
  caption, 
  layout = 'full',
  aspectRatio = 16 / 9 
}: ImageBlockProps) => {
  const layoutClasses = {
    full: 'w-full',
    left: 'md:float-left md:w-1/2 md:mr-8 md:mb-4',
    right: 'md:float-right md:w-1/2 md:ml-8 md:mb-4',
  };

  return (
    <FadeIn className={`${layoutClasses[layout]} mb-8 clear-both`}>
      <motion.figure
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden rounded-xl shadow-medium"
      >
        <AspectRatio ratio={aspectRatio}>
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
          />
        </AspectRatio>
        {caption && (
          <figcaption className="px-4 py-3 bg-card text-sm text-muted-foreground italic">
            {caption}
          </figcaption>
        )}
      </motion.figure>
    </FadeIn>
  );
};
