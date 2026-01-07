import { motion } from 'framer-motion';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  index?: number;
}

const ServiceCard = ({ icon: Icon, title, description, href, index = 0 }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link to={href}>
        <motion.div
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="group relative h-full p-6 lg:p-8 rounded-2xl glass-card overflow-hidden card-hover-premium"
        >
          {/* Glow effect on hover */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-[rgba(0,245,212,0.2)] to-[rgba(0,180,255,0.2)] opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-300" />

          <div className="relative z-10">
            {/* Icon */}
            <div className="mb-5 inline-flex p-3 rounded-xl bg-gradient-primary">
              <Icon className="w-6 h-6 text-primary-foreground" />
            </div>

            {/* Title */}
            <h3 className="card-title font-heading font-semibold text-xl text-foreground mb-3 transition-colors duration-300">
              {title}
            </h3>

            {/* Description */}
            <p className="card-description text-muted-foreground leading-relaxed mb-4 transition-colors duration-300">
              {description}
            </p>

            {/* Learn More Link */}
            <div className="card-link flex items-center gap-2 text-primary font-medium text-sm transition-colors duration-300">
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
};

export default ServiceCard;
