import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ExternalLink, ArrowRight, Filter, X,
  Code, Search, TrendingUp, Palette
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const categories = [
  { id: 'all', label: 'All Projects', icon: Filter },
  { id: 'web', label: 'Web Development', icon: Code },
  { id: 'seo', label: 'SEO', icon: Search },
  { id: 'marketing', label: 'Digital Marketing', icon: TrendingUp },
  { id: 'design', label: 'Design', icon: Palette },
];

const projects = [
  {
    id: 1,
    title: 'TechStart E-commerce Platform',
    category: 'web',
    description: 'Complete e-commerce solution built with Next.js and Shopify integration.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    results: ['300% increase in conversions', '$2M+ revenue generated', '50% faster load times'],
    technologies: ['Next.js', 'Shopify', 'Tailwind CSS'],
    link: '#',
  },
  {
    id: 2,
    title: 'GrowthLab SEO Campaign',
    category: 'seo',
    description: 'Comprehensive SEO strategy that achieved page one rankings for 50+ keywords.',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=600&fit=crop',
    results: ['Page 1 for 50+ keywords', '400% organic traffic increase', '200% lead generation boost'],
    technologies: ['Technical SEO', 'Content Strategy', 'Link Building'],
    link: '#',
  },
  {
    id: 3,
    title: 'FinanceHub Brand Identity',
    category: 'design',
    description: 'Complete brand redesign including logo, guidelines, and marketing materials.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    results: ['40% brand recognition increase', 'Award-winning design', 'Consistent brand presence'],
    technologies: ['Brand Strategy', 'Logo Design', 'UI/UX'],
    link: '#',
  },
  {
    id: 4,
    title: 'HealthPlus Marketing Campaign',
    category: 'marketing',
    description: 'Multi-channel digital marketing campaign with PPC and social media.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
    results: ['5x ROI on ad spend', '10K+ leads generated', '80% lower CPA'],
    technologies: ['Google Ads', 'Meta Ads', 'Analytics'],
    link: '#',
  },
  {
    id: 5,
    title: 'EduLearn Platform',
    category: 'web',
    description: 'Learning management system with course creation and student tracking.',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
    results: ['50K+ active users', '99.9% uptime', '4.9/5 user rating'],
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    link: '#',
  },
  {
    id: 6,
    title: 'RestaurantPro Website',
    category: 'web',
    description: 'Modern restaurant website with online ordering and reservation system.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
    results: ['200% online orders increase', 'Mobile-first design', 'Integrated POS'],
    technologies: ['WordPress', 'WooCommerce', 'Custom Theme'],
    link: '#',
  },
  {
    id: 7,
    title: 'SaaS Startup SEO',
    category: 'seo',
    description: 'B2B SaaS SEO strategy focusing on high-intent commercial keywords.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    results: ['150% MRR growth', 'Top 3 for 30 keywords', '60% reduction in CAC'],
    technologies: ['B2B SEO', 'Content Marketing', 'CRO'],
    link: '#',
  },
  {
    id: 8,
    title: 'Fashion Brand Campaign',
    category: 'marketing',
    description: 'Influencer marketing and social media campaign for fashion brand launch.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    results: ['1M+ impressions', '50K followers gained', '300% engagement increase'],
    technologies: ['Instagram', 'TikTok', 'Influencer Marketing'],
    link: '#',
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

      {/* Filter Section */}
      <section className="py-8 sticky top-16 lg:top-20 z-30 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-primary text-primary-foreground'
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
                    className="group cursor-pointer rounded-2xl glass-card overflow-hidden h-full"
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
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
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
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card"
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
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4">
                  {categories.find(c => c.id === selectedProject.category)?.label}
                </span>
                
                <h2 className="font-heading text-3xl font-bold mb-4">
                  {selectedProject.title}
                </h2>
                
                <p className="text-muted-foreground mb-6">
                  {selectedProject.description}
                </p>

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

                <div className="mb-6">
                  <h3 className="font-heading text-lg font-semibold mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 rounded-full bg-muted text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Link to="/contact">
                    <Button className="bg-gradient-primary text-primary-foreground">
                      Start Similar Project
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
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
