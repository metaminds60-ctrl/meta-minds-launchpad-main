import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const HeroBackground = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Mouse position tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovering, setIsHovering] = useState(false);

  // Smooth spring animation for mouse following
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Parallax transforms - different speeds create depth
  const y1 = useTransform(scrollY, [0, 500], [0, 150]); // Slow - far layer
  const y2 = useTransform(scrollY, [0, 500], [0, 100]); // Medium
  const y3 = useTransform(scrollY, [0, 500], [0, 50]);  // Fast - close layer
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => setIsHovering(false);

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseenter', handleMouseEnter);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseenter', handleMouseEnter);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Mouse-following glow effect */}
      <motion.div
        className="pointer-events-none absolute z-10"
        style={{
          x: smoothMouseX,
          y: smoothMouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        {/* Primary glow */}
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--primary) / 0.15) 0%, hsl(var(--primary) / 0.05) 40%, transparent 70%)',
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1 : 0.8,
          }}
          transition={{ duration: 0.3 }}
        />
        {/* Secondary glow ring */}
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--secondary) / 0.1) 0%, transparent 60%)',
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? 1.2 : 0.8,
          }}
          transition={{ duration: 0.4, delay: 0.05 }}
        />
        {/* Inner bright spot */}
        <motion.div
          className="absolute w-4 h-4 rounded-full bg-primary/40 blur-sm"
          style={{
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            opacity: isHovering ? 1 : 0,
            scale: isHovering ? [1, 1.2, 1] : 0.5,
          }}
          transition={{ 
            opacity: { duration: 0.2 },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      </motion.div>
      {/* Base gradient background - fixed */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/50" />
      
      {/* Far layer - slowest parallax (orbs) */}
      <motion.div style={{ y: y1, opacity, scale }} className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/20 blur-[100px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-secondary/25 blur-[80px]"
          animate={{
            x: [0, -40, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/3 w-64 h-64 rounded-full bg-primary/15 blur-[60px]"
          animate={{
            x: [0, 30, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </motion.div>

      {/* Grid pattern overlay - medium parallax */}
      <motion.div 
        style={{ y: y2, opacity }} 
        className="absolute inset-0 bg-grid-pattern opacity-40" 
      />

      {/* Middle layer - geometric shapes with medium parallax */}
      <motion.div style={{ y: y2, opacity }} className="absolute inset-0">
        {/* 3D Cube wireframe */}
        <motion.div
          className="absolute top-[15%] right-[10%] w-32 h-32 lg:w-48 lg:h-48"
          animate={{
            rotateX: [0, 360],
            rotateY: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ perspective: 1000 }}
        >
          <div className="relative w-full h-full transform-gpu" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute inset-0 border-2 border-primary/30 rounded-lg" 
                 style={{ transform: 'translateZ(24px)' }} />
            <div className="absolute inset-0 border-2 border-primary/20 rounded-lg" 
                 style={{ transform: 'translateZ(-24px)' }} />
            <div className="absolute inset-0 border-2 border-secondary/30 rounded-lg" 
                 style={{ transform: 'rotateY(90deg) translateZ(24px)' }} />
            <div className="absolute inset-0 border-2 border-secondary/20 rounded-lg" 
                 style={{ transform: 'rotateY(-90deg) translateZ(24px)' }} />
          </div>
        </motion.div>

        {/* Large decorative circles */}
        <motion.div
          className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full border border-primary/10"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full border border-secondary/5"
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Close layer - fastest parallax (smaller shapes) */}
      <motion.div style={{ y: y3, opacity }} className="absolute inset-0">
        {/* Floating torus ring */}
        <motion.div
          className="absolute bottom-[20%] left-[8%] w-24 h-24 lg:w-40 lg:h-40"
          animate={{
            rotateX: [45, 45],
            rotateZ: [0, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="w-full h-full rounded-full border-4 border-secondary/40 
                          shadow-[0_0_30px_rgba(155,93,229,0.3)]" />
          <div className="absolute inset-4 rounded-full border-2 border-primary/30" />
        </motion.div>

        {/* Floating hexagon */}
        <motion.svg
          className="absolute top-[40%] left-[5%] w-16 h-16 lg:w-24 lg:h-24"
          viewBox="0 0 100 100"
          animate={{
            rotate: [0, 360],
            y: [0, -20, 0],
          }}
          transition={{
            rotate: { duration: 25, repeat: Infinity, ease: "linear" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <polygon 
            points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" 
            fill="none" 
            stroke="hsl(var(--primary))" 
            strokeWidth="2"
            opacity="0.4"
          />
          <polygon 
            points="50,20 80,35 80,65 50,80 20,65 20,35" 
            fill="none" 
            stroke="hsl(var(--secondary))" 
            strokeWidth="1.5"
            opacity="0.3"
          />
        </motion.svg>

        {/* Floating diamond */}
        <motion.div
          className="absolute top-[60%] right-[15%] w-12 h-12 lg:w-20 lg:h-20"
          animate={{
            rotate: [45, 225, 45],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full border-2 border-primary/40 rounded-sm 
                          shadow-[0_0_20px_rgba(0,245,212,0.2)]" />
        </motion.div>

        {/* Triangle */}
        <motion.svg
          className="absolute top-[25%] left-[25%] w-12 h-12 lg:w-16 lg:h-16"
          viewBox="0 0 100 100"
          animate={{
            rotate: [0, -360],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            rotate: { duration: 30, repeat: Infinity, ease: "linear" },
            opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <polygon 
            points="50,10 90,85 10,85" 
            fill="none" 
            stroke="hsl(var(--primary))" 
            strokeWidth="2"
          />
        </motion.svg>
      </motion.div>

      {/* Foreground particles - no parallax for contrast */}
      <motion.div style={{ opacity }} className="absolute inset-0 pointer-events-none">
        {/* Floating dots/particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-primary/60"
            style={{
              top: `${15 + (i * 10)}%`,
              left: `${10 + (i * 12)}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3,
            }}
          />
        ))}

        {/* Connection lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <motion.line
            x1="10%" y1="30%" x2="25%" y2="50%"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.line
            x1="75%" y1="20%" x2="90%" y2="40%"
            stroke="hsl(var(--secondary))"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
          <motion.line
            x1="85%" y1="60%" x2="70%" y2="80%"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: [0, 1, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
        </svg>
      </motion.div>

      {/* Noise texture overlay - static */}
      <div className="absolute inset-0 bg-noise opacity-[0.03]" />

      {/* Vignette effect - static */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background))_70%)]" />
    </div>
  );
};

export default HeroBackground;
