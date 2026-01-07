import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, BookOpen, Video, FileText, Users, Clock,
  CheckCircle2, Star, ArrowRight, Play, Download, Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const products = [
  {
    id: 1,
    type: 'course',
    title: 'Complete Digital Marketing Masterclass',
    description: 'Master digital marketing from beginner to expert with 60+ hours of video content, real-world projects, and lifetime access.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop',
    price: 299,
    originalPrice: 599,
    rating: 4.9,
    students: 2500,
    duration: '60+ hours',
    modules: 12,
    features: [
      'Complete SEO Mastery',
      'Social Media Marketing',
      'Google & Meta Ads',
      'Content Marketing',
      'Email Marketing',
      'Analytics & Tracking',
      'Real-world Projects',
      'Certificate of Completion',
    ],
    curriculum: [
      { title: 'Introduction to Digital Marketing', lessons: 8 },
      { title: 'SEO Fundamentals & Advanced Techniques', lessons: 15 },
      { title: 'Social Media Strategy', lessons: 12 },
      { title: 'Paid Advertising Mastery', lessons: 14 },
      { title: 'Content Marketing', lessons: 10 },
      { title: 'Email Marketing & Automation', lessons: 8 },
    ],
    featured: true,
  },
  {
    id: 2,
    type: 'ebook',
    title: 'SEO Blueprint 2024',
    description: 'The definitive guide to SEO with actionable strategies, checklists, and templates to rank any website.',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=500&fit=crop',
    price: 49,
    originalPrice: 99,
    rating: 4.8,
    students: 5000,
    pages: 250,
    features: [
      '250+ Pages of Content',
      'Keyword Research Templates',
      'Technical SEO Checklist',
      'Link Building Strategies',
      'Content Optimization Guide',
      'Lifetime Updates',
    ],
    featured: false,
  },
  {
    id: 3,
    type: 'template',
    title: 'Social Media Content Calendar',
    description: 'Plan 365 days of social media content with our comprehensive Notion template and content ideas.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=500&fit=crop',
    price: 29,
    originalPrice: 49,
    rating: 4.7,
    students: 3200,
    features: [
      '365 Day Content Calendar',
      '500+ Post Ideas',
      'Hashtag Library',
      'Analytics Tracker',
      'Canva Templates',
      'Free Updates',
    ],
    featured: false,
  },
];

const testimonials = [
  {
    name: 'Alex Thompson',
    role: 'Marketing Manager',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    quote: 'This course transformed my career. I went from knowing nothing about digital marketing to landing a 6-figure job.',
    rating: 5,
  },
  {
    name: 'Jessica Lee',
    role: 'Entrepreneur',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
    quote: 'The SEO Blueprint helped me rank my website on page 1 within 3 months. Absolutely worth every penny.',
    rating: 5,
  },
  {
    name: 'Michael Brown',
    role: 'Agency Owner',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    quote: 'I use the content calendar for all my clients. It saves me hours every week and keeps everything organized.',
    rating: 5,
  },
];

const DigitalProduct = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [email, setEmail] = useState('');

  const featuredProduct = products.find(p => p.featured);

  return (
    <>
      <SEO 
        title="Digital Products — Courses & Resources | Meta Minds"
        description="Level up your digital marketing skills with Meta Minds' courses, ebooks, and templates. Learn SEO, social media, PPC and more."
        canonical="https://metaminds.online/digital-product"
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
        <div className="absolute inset-0 bg-radial-gradient" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border text-sm text-muted-foreground mb-6"
            >
              <GraduationCap className="w-4 h-4 text-primary" />
              Learn From Experts
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              Level Up Your{' '}
              <span className="text-gradient">Digital Skills</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Master digital marketing with our premium courses, ebooks, and templates 
              created by industry experts.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Featured Product */}
      {featuredProduct && (
        <section className="py-16 border-y border-border bg-muted/20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="relative rounded-3xl overflow-hidden glass-card"
                  >
                    <img
                      src={featuredProduct.image}
                      alt={featuredProduct.title}
                      className="w-full aspect-video object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 opacity-0 hover:opacity-100 transition-opacity">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 rounded-full bg-primary flex items-center justify-center cursor-pointer"
                      >
                        <Play className="w-8 h-8 text-primary-foreground ml-1" />
                      </motion.div>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                        Best Seller
                      </span>
                    </div>
                  </motion.div>
                </div>

                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <span className="text-muted-foreground text-sm">
                      {featuredProduct.rating} ({featuredProduct.students.toLocaleString()}+ students)
                    </span>
                  </div>

                  <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
                    {featuredProduct.title}
                  </h2>

                  <p className="text-muted-foreground mb-6">
                    {featuredProduct.description}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Video className="w-4 h-4 text-primary" />
                      <span>{featuredProduct.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span>{featuredProduct.modules} Modules</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4 text-primary" />
                      <span>{featuredProduct.students.toLocaleString()}+ Students</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-4xl font-heading font-bold text-gradient">
                      ${featuredProduct.price}
                    </span>
                    <span className="text-xl text-muted-foreground line-through">
                      ${featuredProduct.originalPrice}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium">
                      Save {Math.round((1 - featuredProduct.price / featuredProduct.originalPrice) * 100)}%
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button 
                      size="lg" 
                      className="bg-gradient-primary text-primary-foreground font-semibold h-12 px-8"
                      onClick={() => setSelectedProduct(featuredProduct)}
                    >
                      Enroll Now
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-12 px-8">
                      Preview Course
                    </Button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Curriculum Section */}
      {featuredProduct?.curriculum && (
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="text-center mb-12">
              <h2 className="font-heading text-3xl font-bold mb-4">
                Course <span className="text-gradient">Curriculum</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                A comprehensive curriculum designed to take you from beginner to expert.
              </p>
            </AnimatedSection>

            <div className="max-w-3xl mx-auto grid gap-4">
              {featuredProduct.curriculum.map((module, index) => (
                <AnimatedSection key={module.title} delay={index * 0.05}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-6 rounded-2xl glass-card"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                        {index + 1}
                      </div>
                      <h3 className="font-medium">{module.title}</h3>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {module.lessons} lessons
                    </span>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other Products */}
      <section className="py-16 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">
              More <span className="text-gradient">Resources</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of ebooks, templates, and tools.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.filter(p => !p.featured).map((product, index) => (
              <AnimatedSection key={product.id} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl glass-card overflow-hidden h-full"
                >
                  <div className="relative overflow-hidden aspect-video">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium backdrop-blur-sm capitalize">
                        {product.type}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'fill-primary text-primary' : 'text-muted'}`} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({product.students.toLocaleString()})
                      </span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-heading font-bold text-gradient">
                          ${product.price}
                        </span>
                        <span className="text-sm text-muted-foreground line-through">
                          ${product.originalPrice}
                        </span>
                      </div>
                      <Button size="sm" className="bg-gradient-primary text-primary-foreground">
                        {product.type === 'ebook' || product.type === 'template' ? (
                          <>
                            <Download className="w-3 h-3 mr-1" />
                            Get
                          </>
                        ) : (
                          'Enroll'
                        )}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 border-y border-border bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold mb-4">
              Student <span className="text-gradient">Success Stories</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl glass-card h-full"
                >
                  <div className="flex items-center gap-0.5 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-primary">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Capture CTA */}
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
                <Award className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4 text-foreground transition-colors duration-300">
                  Get a <span className="text-gradient">Free Mini-Course</span>
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8 transition-colors duration-300">
                  Enter your email to receive our free 5-day digital marketing crash course.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <Input 
                    type="email" 
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 bg-muted/50 border-border rounded-full text-foreground placeholder:text-muted-foreground"
                  />
                  <Button className="bg-gradient-primary text-primary-foreground font-semibold h-12 px-8 rounded-full">
                    Get Free Access
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-4 transition-colors duration-300">
                  No spam. Unsubscribe anytime.
                </p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default DigitalProduct;
