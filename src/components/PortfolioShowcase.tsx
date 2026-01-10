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
    title: 'MetaMinds',
    category: 'Digital Agency Website',
    image: "/portfolio/metaminds.jpg",
    description: 'AI-powered digital marketing agency website designed to convert visitors into qualified leads with modern UI, SEO optimization, and high-performance architecture.',
    client: 'Meta Minds.',
    year: '2025',
    services: ['Web Design & Development', 'SEO Optimization', 'Brand Positioning'],
  },
  {
    id: 2,
    title: 'Website Development Services Platform',
    category: 'Website Development',
    image: "/portfolio/webminds.jpg",
    description: 'A modern website development services platform designed to showcase professional web solutions, highlight service offerings, and convert visitors into high-quality business leads through clean UI, fast performance, and SEO-optimized structure.',
    client: 'WebMinds (Internal Project)',
    year: '2025',
    services: ['Website Design & Development', 'UI/UX Design', 'SEO-Optimized Structure'],
  },
  {
    id: 3,
    title: 'New Al Madina Travels',
    category: 'Travel Agency Website',
    image: "/portfolio/new-al-madina-travels.jpg",
    description: 'Professional travel agency website built for Umrah and Hajj services, featuring service pages, lead forms, and trust-focused UI.',
    client: 'New Al Madina Travels',
    year: '2025',
    services: ['Website Development', 'UI/UX Design', 'Lead Generation Setup'],
  },
  {
    id: 4,
    title: 'DU Graphics Printers',
    category: 'Business Website',
    image: "/portfolio/dugraphics-printers.jpg",
    description: 'Modern business website for a printing company showcasing services, portfolio, and inquiry-driven design for B2B clients.',
    client: 'DU Graphics & Printers',
    year: '2023',
    services: ['Business Website Development', 'Branding Support', 'Conversion Optimization'],
  },
  {
    id: 5,
    title: 'Ragini Fashion Store',
    category: 'E-commerce Website',
    image: "/portfolio/ragini-fashion-store.jpg",
    description: 'Online fashion store built with product showcases, brand aesthetics, and conversion-optimized shopping experience.',
    client: 'Ragini Fashion',
    year: '2023',
    services: ['E-commerce Development', 'Product UI Design', 'Conversion Optimization'],
  },
  {
    id: 6,
    title: 'Naz-o-Nakhre',
    category: 'Fashion & Beauty Brand',
    image: "/portfolio/naz-o-nakhre.jpg",
    description: 'Elegant brand website for a beauty and fashion brand focused on visual storytelling and social media integration.',
    client: 'Naz-o-Nakhre',
    year: '2024',
    services: ['E-commerce', 'Brand Website Design', 'Social Media Integration'],
  },
  {
    id: 7,
    title: 'Inventory Billing System',
    category: 'Web Application',
    image: "/portfolio/inventory-billing-system.jpg",
    description: 'Custom inventory and billing system developed to manage products, invoices, customers, and daily sales operations efficiently.',
    client: 'Internal Projectt',
    year: '2025',
    services: ['Web App Development', 'Database Design', 'Business Automation'],
  },
  {
    id: 8,
    title: 'Inventory Management System',
    category: 'Software Solution',
    image: "/portfolio/inventory-management-system.jpg",
    description: 'Advanced inventory management software designed to track stock, suppliers, and reports with role-based access.',
    client: 'Enterprise Client.',
    year: '2025',
    services: ['Software Development', 'System Architecture', 'Performance Optimization'],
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
