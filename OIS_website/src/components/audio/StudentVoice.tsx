import { useState, useRef, useEffect } from 'react';
import { Play, Pause } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface StudentVoiceProps {
  name: string;
  grade: string;
  question: string;
  audioSrc?: string;
  className?: string;
}

export const StudentVoice = ({ 
  name, 
  grade, 
  question, 
  audioSrc,
  className 
}: StudentVoiceProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const animationRef = useRef<number>();

  // Generate random but consistent bar heights for this student
  const barHeights = useRef(
    Array.from({ length: 32 }, () => 0.3 + Math.random() * 0.7)
  ).current;

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const updateProgress = () => {
    if (audioRef.current) {
      const currentProgress = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(currentProgress);
      
      if (audioRef.current.currentTime < audioRef.current.duration) {
        animationRef.current = requestAnimationFrame(updateProgress);
      }
    }
  };

  const togglePlay = () => {
    if (!audioRef.current) {
      // Demo mode without actual audio
      setIsPlaying(!isPlaying);
      if (!isPlaying) {
        // Simulate playback progress for demo
        let start = progress;
        const simulateProgress = () => {
          start += 0.5;
          if (start >= 100) {
            start = 0;
            setIsPlaying(false);
          }
          setProgress(start);
          if (start < 100 && isPlaying) {
            animationRef.current = requestAnimationFrame(simulateProgress);
          }
        };
        animationRef.current = requestAnimationFrame(simulateProgress);
      }
      return;
    }

    if (isPlaying) {
      audioRef.current.pause();
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    } else {
      audioRef.current.play();
      animationRef.current = requestAnimationFrame(updateProgress);
    }
    setIsPlaying(!isPlaying);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setProgress(0);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      className={cn(
        "flex items-center gap-4 p-4 rounded-xl bg-card/50 backdrop-blur-sm border border-border/50",
        "hover:border-primary/20 transition-colors duration-300",
        className
      )}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      {audioSrc && (
        <audio
          ref={audioRef}
          src={audioSrc}
          onEnded={handleEnded}
          onLoadedMetadata={handleLoadedMetadata}
          preload="metadata"
        />
      )}

      {/* Play Button */}
      <motion.button
        onClick={togglePlay}
        className={cn(
          "flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center",
          "bg-primary text-primary-foreground",
          "hover:bg-primary/90 transition-colors duration-200",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2"
        )}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5" />
        ) : (
          <Play className="w-5 h-5 ml-0.5" />
        )}
      </motion.button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Student Info */}
        <div className="flex items-baseline gap-2 mb-1">
          <span className="font-medium text-foreground">{name}</span>
          <span className="text-xs text-muted-foreground">{grade}</span>
        </div>

        {/* Question */}
        <p className="text-sm text-muted-foreground italic mb-2 line-clamp-1">
          "{question}"
        </p>

        {/* Waveform */}
        <div className="flex items-center gap-[2px] h-6">
          {barHeights.map((height, i) => {
            const barProgress = (i / barHeights.length) * 100;
            const isActive = barProgress <= progress;
            const isAnimating = isPlaying && Math.abs(barProgress - progress) < 10;
            
            return (
              <motion.div
                key={i}
                className={cn(
                  "w-1 rounded-full transition-colors duration-150",
                  isActive ? "bg-primary" : "bg-muted-foreground/30"
                )}
                style={{ 
                  height: `${height * 100}%`,
                }}
                animate={isAnimating ? {
                  scaleY: [1, 1.2, 1],
                } : {}}
                transition={{
                  duration: 0.3,
                  repeat: isAnimating ? Infinity : 0,
                  repeatType: "reverse"
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Duration */}
      <div className="flex-shrink-0 text-xs text-muted-foreground tabular-nums">
        {duration > 0 ? formatTime(duration) : '0:25'}
      </div>
    </motion.div>
  );
};
