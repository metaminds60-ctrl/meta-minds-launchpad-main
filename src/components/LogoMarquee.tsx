import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface Logo {
  name: string;
  icon?: React.ReactNode;
}

interface LogoMarqueeProps {
  logos: Logo[];
  className?: string;
  speed?: number;
  direction?: 'left' | 'right';
}

const LogoMarquee = ({ logos, className, speed = 30, direction = 'left' }: LogoMarqueeProps) => {
  // Double the logos for seamless loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Gradient Masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex gap-8 md:gap-16"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 flex items-center justify-center px-6 py-4 rounded-xl glass-card hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-center gap-3">
              {logo.icon && (
                <span className="text-muted-foreground group-hover:text-primary transition-colors duration-300">
                  {logo.icon}
                </span>
              )}
              <span className="text-lg md:text-xl font-heading font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-300 whitespace-nowrap">
                {logo.name}
              </span>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default LogoMarquee;
