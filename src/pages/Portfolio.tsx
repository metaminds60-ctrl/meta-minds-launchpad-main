import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, ArrowRight, Filter, X,
  Code, Search, TrendingUp, Palette, Globe,
  Briefcase, ShoppingBag, Plane, Cpu
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

// Updated categories to match all project types
const categories = [
  { id: 'all', label: 'All Projects', icon: Filter },
  { id: 'web', label: 'Web Development', icon: Code },
  { id: 'seo', label: 'SEO', icon: Search },
  { id: 'marketing', label: 'Digital Marketing', icon: TrendingUp },
  { id: 'software', label: 'Software', icon: Cpu },
  { id: 'ecommerce', label: 'E-commerce', icon: ShoppingBag },
  { id: 'travel', label: 'Travel', icon: Plane },
  { id: 'business', label: 'Business', icon: Briefcase },
];

const projects = [
  {
    id: 1,
    title: 'MetaMinds – AI-Driven Digital Marketing Agency Website',
    category: 'marketing',
    description: 'A conversion-focused digital marketing agency website built to showcase AI-powered marketing services, generate qualified leads, and establish strong online brand authority.',
    image: '/portfolio/metaminds.jpg',
    results: [
      '3x increase in inbound leads',
      'Higher brand credibility and trust',
      'Improved SEO visibility'
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'SEO Optimization', 'UI/UX Design', 'Lead Generation', 'Digital Marketing'],
    tags: ['Digital Marketing', 'Lead Generation', 'SEO', 'React', 'UI/UX'],
    link: 'https://metaminds.online'
  },
  {
    id: 2,
    title: 'WebMinds – Website Development Services Platform',
    category: 'web',
    description: 'A high-performance website development services platform designed to attract business clients, showcase professional web solutions, and convert visitors into qualified leads.',
    image: '/portfolio/webminds.jpg',
    results: [
      '4x increase in lead inquiries',
      '65% improvement in page load speed',
      'Higher client engagement and conversion rate'
    ],
    technologies: ['React', 'Vite', 'Tailwind CSS', 'SEO Optimization', 'UI/UX Design', 'Performance'],
    tags: ['Web Development', 'React', 'SEO', 'Performance', 'UI/UX'],
    link: 'https://webminds-main.vercel.app/',
  },
  {
    id: 3,
    title: 'New Al Madina Travels – Umrah & Hajj Booking Website',
    category: 'travel',
    description: 'A professional travel agency website designed for Umrah and Hajj services, optimized for lead generation, trust building, and mobile-friendly user experience.',
    image: '/portfolio/new-al-madina-travels.jpg',
    results: [
      'Higher inquiry conversion rate',
      'Improved mobile user engagement',
      'Better online booking visibility'
    ],
    technologies: ['React', 'Tailwind CSS', 'Form Integrations', 'SEO', 'Mobile Optimization', 'Booking System'],
    tags: ['Travel', 'Booking System', 'SEO', 'React', 'Lead Forms'],
    link: 'https://www.newalmadinatravels.com/'
  },
  {
    id: 4,
    title: 'DU Graphics & Printers – Business Website',
    category: 'business',
    description: 'A modern business website built for a printing company to showcase services, portfolio, and convert visitors into B2B clients.',
    image: '/portfolio/dugraphics-printers.jpg',
    results: [
      'More client inquiries',
      'Improved brand image',
      'Better service visibility'
    ],
    technologies: ['WordPress', 'UI/UX Design', 'Business Website', 'SEO', 'B2B Marketing'],
    tags: ['Business Website', 'WordPress', 'B2B', 'SEO', 'Printing'],
    link: 'https://dugraphicsprinters.com/'
  },
  {
    id: 5,
    title: 'SEO Agency – Lead Generation Website',
    category: 'seo',
    description: 'An SEO-optimized agency website built to rank for competitive keywords and convert organic traffic into paying clients.',
    image: '/portfolio/seo-agency-website.jpg',
    results: [
      'Higher search rankings',
      'More organic leads',
      'Improved website authority'
    ],
    technologies: ['SEO Strategy', 'On-Page SEO', 'Technical SEO', 'Content Marketing', 'Link Building', 'Keyword Research'],
    tags: ['SEO Agency', 'Lead Generation', 'SEO Optimization', 'Keyword Ranking', 'Organic Traffic'],
    link: '#'
  },
  {
    id: 6,
    title: 'Makkah Travels – Travel Services Website',
    category: 'travel',
    description: 'A conversion-optimized travel services website designed for Umrah packages, inquiries, and trust-based user experience.',
    image: '/portfolio/makkah-travels.jpg',
    results: [
      'Increased Umrah inquiries',
      'Higher trust from customers',
      'Better mobile performance'
    ],
    technologies: ['Web Design', 'Lead Forms', 'SEO', 'UI/UX', 'Trust Building', 'Mobile First'],
    tags: ['Travel Services', 'Umrah', 'Lead Forms', 'Mobile UX', 'Trust Building'],
    link: '#'
  },
  {
    id: 7,
    title: 'Ragini – Online Fashion Store',
    category: 'ecommerce',
    description: 'A stylish e-commerce fashion store designed to showcase products, improve shopping experience, and increase online sales.',
    image: '/portfolio/ragini-fashion-store.jpg',
    results: [
      'Improved product presentation',
      'Higher customer engagement',
      'Better conversion rate'
    ],
    technologies: ['E-commerce', 'Product UI', 'UX Optimization', 'Shopping Cart', 'Payment Gateway', 'Inventory Management'],
    tags: ['E-commerce', 'Fashion Store', 'Product UI', 'Shopping Cart', 'Online Sales'],
    link: 'https://ragini.pk/'
  },
  {
    id: 8,
    title: 'Naz-o-Nakhre – Fashion & Beauty Brand Website',
    category: 'ecommerce',
    description: 'A visually rich fashion and beauty brand website designed to highlight products, storytelling, and social media presence.',
    image: '/portfolio/naz-o-nakhre.jpg',
    results: [
      'Stronger brand identity',
      'Higher social engagement',
      'Improved online visibility'
    ],
    technologies: ['UI/UX Design', 'Branding', 'Web Design', 'Social Integration', 'Visual Storytelling'],
    tags: ['Fashion Brand', 'Beauty', 'Brand Identity', 'UI/UX', 'Social Media'],
    link: 'https://nazonakhre.store/'
  },
  {
    id: 9,
    title: 'Inventory Billing System',
    category: 'software',
    description: 'A custom inventory and billing system designed to manage products, sales, invoices, and customer records efficiently.',
    image: '/portfolio/inventory-billing-system.jpg',
    results: [
      'Automated billing process',
      'Reduced manual errors',
      'Improved business efficiency'
    ],
    technologies: ['React', 'Node.js', 'Database Management', 'Business Logic', 'Reporting', 'Invoice System'],
    tags: ['Inventory System', 'Billing Software', 'React', 'Node.js', 'Business Automation'],
    link: '#'
  },
  {
    id: 10,
    title: 'Inventory Management System',
    category: 'software',
    description: 'A powerful inventory management platform that tracks stock levels, suppliers, and reports with role-based access.',
    image: '/portfolio/inventory-management-system.jpg',
    results: [
      'Accurate stock tracking',
      'Better supply chain management',
      'Reduced inventory loss'
    ],
    technologies: ['React', 'Database Systems', 'Admin Dashboard', 'Reporting', 'Stock Management', 'Supplier Portal'],
    tags: ['Inventory Management', 'Stock Control', 'Dashboard', 'Reporting', 'Supply Chain'],
    link: '#'
  },
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeCategory === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <>
      <SEO 
        title="Portfolio — Our Work | Meta Minds"
        description="Explore Meta Minds' portfolio of successful web development, SEO, and digital marketing projects. See real results from real clients."
        canonical="https://metaminds.online/portfolio"
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Our <span className="text-gradient">Portfolio</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Discover how we've helped businesses achieve remarkable results through 
              strategic digital solutions.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Section with Scrollbar */}
      <section className="py-8 sticky top-16 lg:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-primary text-primary-foreground shadow-lg'
                    : 'bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer rounded-2xl glass-card overflow-hidden h-full flex flex-col"
                  >
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium backdrop-blur-sm">
                          {categories.find(c => c.id === project.category)?.label}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-grow">
                      <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      
                      {/* Tags Section - Updated */}
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tags?.map((tag) => (
                            <span 
                              key={tag} 
                              className="text-xs px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors cursor-default"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-4 border-t border-border/50">
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            {project.technologies.length} technologies
                          </div>
                          <div className="flex items-center text-sm text-primary font-medium">
                            View Details
                            <ArrowRight className="ml-1 w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal with Live Preview Button */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-background/80 hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-video overflow-hidden rounded-t-3xl">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
              </div>

              <div className="p-8 -mt-16 relative">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <span className="inline-block px-4 py-2 rounded-full bg-primary/20 text-primary text-sm font-medium">
                    {categories.find(c => c.id === selectedProject.category)?.label}
                  </span>
                  
                  {/* Live Project Button */}
                  {selectedProject.link && selectedProject.link !== '#' && (
                    <a 
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-primary text-primary-foreground text-sm font-medium hover:shadow-lg transition-all"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Globe className="w-4 h-4" />
                      View Live Project
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                
                <h2 className="font-heading text-3xl font-bold mb-4">
                  {selectedProject.title}
                </h2>
                
                <p className="text-muted-foreground mb-6">
                  {selectedProject.description}
                </p>

                {/* Tags in Modal */}
                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold mb-3">Project Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags?.map((tag) => (
                      <span key={tag} className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold mb-3">Key Results</h3>
                  <ul className="space-y-2">
                    {selectedProject.results.map((result) => (
                      <li key={result} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="font-heading text-lg font-semibold mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="px-4 py-2 rounded-full bg-muted text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Link to="/contact">
                    <Button className="bg-gradient-primary text-primary-foreground px-6">
                      Start Similar Project
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  
                  {selectedProject.link && selectedProject.link !== '#' && (
                    <a 
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" className="gap-2">
                        <ExternalLink className="w-4 h-4" />
                        Visit Website
                      </Button>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group relative rounded-3xl overflow-hidden p-8 lg:p-16 text-center glass-card border-gradient cta-section-hover"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 transition-opacity duration-300 group-hover:opacity-0" />
              <div className="relative z-10">
                <h2 className="font-heading text-3xl lg:text-5xl font-bold mb-4 text-foreground transition-colors duration-300">
                  Let's Build Something <span className="text-gradient">Amazing</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8 transition-colors duration-300">
                  Ready to see your business in our portfolio? Let's create your success story.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-primary text-primary-foreground font-semibold px-8 h-12">
                    Start Your Project
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Portfolio;