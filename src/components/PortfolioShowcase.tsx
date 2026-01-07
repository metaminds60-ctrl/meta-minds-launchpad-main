import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, X, Globe, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

const portfolioItems = [
  {
    id: 1,
    title: 'TechStart Platform',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
    description: 'A comprehensive SaaS platform built for tech startups, featuring user management, analytics dashboards, and seamless integrations.',
    client: 'TechStart Inc.',
    year: '2024',
    services: ['Web Development', 'UI/UX Design', 'Cloud Infrastructure'],
  },
  {
    id: 2,
    title: 'GrowthLab SEO',
    category: 'SEO Optimization',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=600&h=400&fit=crop',
    description: 'Complete SEO overhaul resulting in 340% organic traffic increase and top 3 rankings for 50+ high-value keywords.',
    client: 'GrowthLab Agency',
    year: '2024',
    services: ['SEO Strategy', 'Content Marketing', 'Technical SEO'],
  },
  {
    id: 3,
    title: 'FinanceHub Brand',
    category: 'Brand Identity',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop',
    description: 'Full brand identity redesign for a leading fintech company, including logo, guidelines, and marketing collateral.',
    client: 'FinanceHub',
    year: '2023',
    services: ['Brand Strategy', 'Visual Identity', 'Guidelines'],
  },
  {
    id: 4,
    title: 'HealthPlus Campaign',
    category: 'Digital Marketing',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    description: 'Multi-channel digital marketing campaign achieving 200% ROI and 50,000+ new customer acquisitions.',
    client: 'HealthPlus',
    year: '2024',
    services: ['PPC Advertising', 'Social Media', 'Email Marketing'],
  },
  {
    id: 5,
    title: 'EduLearn LMS',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop',
    description: 'Custom learning management system supporting 100,000+ students with video streaming, assessments, and certifications.',
    client: 'EduLearn Corp',
    year: '2023',
    services: ['Web Development', 'Video Platform', 'Payment Integration'],
  },
  {
    id: 6,
    title: 'RestaurantPro',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop',
    description: 'Feature-rich e-commerce platform for restaurant chains with online ordering, table reservations, and loyalty programs.',
    client: 'RestaurantPro Group',
    year: '2024',
    services: ['E-commerce', 'Mobile App', 'POS Integration'],
  },
  {
    id: 7,
    title: 'SaaS Growth',
    category: 'SEO & Marketing',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=400&fit=crop',
    description: 'Comprehensive growth strategy for a B2B SaaS company, driving 500% increase in qualified leads.',
    client: 'CloudScale Solutions',
    year: '2024',
    services: ['Growth Strategy', 'Content Marketing', 'Lead Generation'],
  },
  {
    id: 8,
    title: 'Fashion Launch',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
    description: 'Viral social media campaign for luxury fashion brand launch, generating 2M+ impressions and 100K+ engagements.',
    client: 'Luxe Fashion Co.',
    year: '2023',
    services: ['Social Media Strategy', 'Influencer Marketing', 'Content Creation'],
  },
];

type PortfolioItem = typeof portfolioItems[0];

const PortfolioShowcase = () => {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
            Our <span className="text-gradient">Portfolio</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore our latest work — projects that showcase our expertise and deliver real results.
          </p>
        </AnimatedSection>

        {/* 4x2 Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="will-change-transform"
              style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
            >
              <button 
                onClick={() => setSelectedProject(item)}
                className="group block w-full text-left"
              >
                <div className="relative rounded-2xl overflow-hidden bg-card border border-border/50 h-full transition-transform duration-300 ease-out hover:-translate-y-1.5">
                  {/* Image Container */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                      style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0)' }}
                    />
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300" />
                    
                    {/* View Icon */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <div className="p-2 rounded-full bg-background/80 backdrop-blur-sm border border-border/50">
                        <ExternalLink className="w-4 h-4 text-primary" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 lg:p-5">
                    <span className="inline-block text-xs font-medium text-primary/80 uppercase tracking-wider mb-2 group-hover:text-primary transition-colors duration-300">
                      {item.category}
                    </span>
                    <h3 className="font-heading text-base lg:text-lg font-semibold text-foreground line-clamp-1">
                      {item.title}
                    </h3>
                  </div>

                  {/* Border glow on hover */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/30 transition-colors duration-300 pointer-events-none" />
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="text-center mt-12">
          <Link to="/portfolio">
            <Button variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10">
              View All Projects
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </AnimatedSection>
      </div>

      {/* Lightbox Modal */}
      <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
        <DialogContent className="max-w-3xl p-0 bg-card border-border/50 max-h-[90vh] flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {selectedProject && (
              <motion.div
                key={selectedProject.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col overflow-hidden"
              >
                {/* Scrollable Container */}
                <div className="overflow-y-auto max-h-[90vh] overscroll-contain">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden flex-shrink-0">
                    <img
                      src={selectedProject.image.replace('w=600&h=400', 'w=1200&h=800')}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 lg:p-8">
                    <DialogHeader className="mb-4">
                      <span className="inline-block text-xs font-medium text-primary uppercase tracking-wider mb-2">
                        {selectedProject.category}
                      </span>
                      <DialogTitle className="font-heading text-2xl lg:text-3xl font-bold text-foreground">
                        {selectedProject.title}
                      </DialogTitle>
                      <DialogDescription className="text-muted-foreground mt-3 text-base">
                        {selectedProject.description}
                      </DialogDescription>
                    </DialogHeader>

                    {/* Meta Info */}
                    <div className="flex flex-wrap gap-4 mb-6 pt-4 border-t border-border/50">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{selectedProject.client}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span>{selectedProject.year}</span>
                      </div>
                    </div>

                    {/* Services */}
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-foreground mb-3">Services Provided</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.services.map((service) => (
                          <span
                            key={service}
                            className="px-3 py-1.5 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action */}
                    <div className="flex gap-3">
                      <Link to="/portfolio" onClick={() => setSelectedProject(null)}>
                        <Button className="bg-primary hover:bg-primary/90">
                          <Globe className="w-4 h-4 mr-2" />
                          View Full Case Study
                        </Button>
                      </Link>
                      <Button variant="outline" onClick={() => setSelectedProject(null)}>
                        Close
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default PortfolioShowcase;
