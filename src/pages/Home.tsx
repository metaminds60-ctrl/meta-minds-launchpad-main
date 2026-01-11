import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Code, Search, TrendingUp, Share2, Target, Palette, 
  ArrowRight, ChevronRight, Sparkles, Users, Award, Zap,
  Building2, Rocket, Globe, Briefcase, ShoppingBag, Cpu, Layers, CircuitBoard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';
import ServiceCard from '@/components/ServiceCard';
import HeroBackground from '@/components/HeroBackground';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import LogoMarquee from '@/components/LogoMarquee';
import NewsletterSignup from '@/components/NewsletterSignup';
import { getFAQSchema, getBreadcrumbSchema, SITE_CONFIG } from '@/lib/seo';

const services = [
  { icon: Code, title: 'Web Development', description: 'Modern React, Next.js, WordPress & Shopify sites built for performance.', href: '/services#web-development' },
  { icon: Search, title: 'SEO Optimization', description: 'Dominate search rankings with technical SEO and content strategy.', href: '/services#seo' },
  { icon: TrendingUp, title: 'Digital Marketing', description: 'Data-driven strategies and funnels that convert visitors to customers.', href: '/services#digital-marketing' },
  { icon: Share2, title: 'Social Media', description: 'Build your brand presence across all major platforms.', href: '/services#social-media' },
  { icon: Target, title: 'Google & Meta Ads', description: 'High-ROI PPC campaigns with precise targeting and tracking.', href: '/services#ads' },
  { icon: Palette, title: 'Graphic Design', description: 'Stunning visuals and branding that capture your essence.', href: '/services#design' },
];

const stats = [
  { value: '150+', label: 'Projects Delivered', icon: Sparkles },
  { value: '98%', label: 'Client Satisfaction', icon: Users },
  { value: '50+', label: 'Happy Clients', icon: Award },
  { value: '5x', label: 'Average ROI', icon: Zap },
];

const testimonials = [
  {
    name: 'Farhan Basharat',
    role: 'Founder, Al-Madina Travels',
    quote: 'Meta Minds built us a beautiful travel website that doubled our Umrah inquiries within weeks. Highly professional and trustworthy team.',
    rating: 5,
    avatar: '/testimonials/farhan.jpg'
  },
  {
    name: 'Sarah Chen',
    role: 'CEO, TechStart',
    quote: 'Meta Minds transformed our online presence. Our conversions increased by 300% within just 3 months.',
    rating: 5,
    avatar: '/testimonials/Sarah.jpg'
  },
  {
    name: 'Michael Torres',
    role: 'Founder, GrowthLab',
    quote: 'The best investment we made. Their SEO expertise put us on the first page of Google and our leads exploded.',
    rating: 5,
    avatar: '/testimonials/Michael.jpg'
  },
  {
    name: 'Hira Khan',
    role: 'Brand Manager, Ragini.pk',
    quote: 'Our fashion store looks premium and converts much better after Meta Minds redesigned everything. Amazing attention to detail.',
    rating: 5,
    avatar: '/testimonials/Hira.jpg'
  },
  {
    name: 'David Kim',
    role: 'VP Marketing, ScaleUp',
    quote: 'The PPC campaigns they manage consistently deliver over 5x ROAS. True experts in digital advertising.',
    rating: 5,
    avatar: '/testimonials/David.jpg'
  },
  {
    name: 'Mr Daniyal',
    role: 'Director, DU Graphics & Printers',
    quote: 'They gave our printing business a strong online presence that brings in regular B2B clients now.',
    rating: 5,
    avatar: '/testimonials/daniyal.jpg'
  }
];


const clientLogos = [
  { name: 'TechStart', icon: <Rocket className="w-5 h-5" /> },
  { name: 'GrowthLab', icon: <TrendingUp className="w-5 h-5" /> },
  { name: 'Realtors', icon: <Cpu className="w-5 h-5" /> },
  { name: 'ScaleUp', icon: <Layers className="w-5 h-5" /> },
  { name: 'Ragini.pk', icon: <ShoppingBag className="w-5 h-5" /> },
  { name: 'DU Graphics', icon: <Globe className="w-5 h-5" /> },
  { name: 'NexGen Corp', icon: <Building2 className="w-5 h-5" /> },
  { name: 'DataFlow', icon: <CircuitBoard className="w-5 h-5" /> },
  { name: 'StartupHub', icon: <Briefcase className="w-5 h-5" /> },
];

const faqs = [
  {
    question: 'How long does it take to build a website?',
    answer: 'Typical website projects take 4-8 weeks depending on complexity. Simple landing pages can be completed in 2-3 weeks, while complex e-commerce or custom web applications may take 8-12 weeks. We provide detailed timelines during our initial consultation.',
  },
  {
    question: 'What is your pricing model?',
    answer: 'We offer flexible pricing based on project scope. Most projects range from $5,000-$50,000 depending on requirements. We provide detailed quotes after understanding your needs during our free strategy call. We also offer monthly retainer packages for ongoing marketing services.',
  },
  {
    question: 'Do you offer ongoing support and maintenance?',
    answer: 'Yes! We offer comprehensive maintenance packages that include security updates, performance monitoring, content updates, and technical support. Our clients enjoy 24/7 support with guaranteed response times based on their service level.',
  },
  {
    question: 'What technologies do you work with?',
    answer: 'We specialize in modern web technologies including React, Next.js, WordPress, and Shopify. For backends, we use Node.js, Python, and various cloud services. We choose the best technology stack based on your specific project requirements and business goals.',
  },
  {
    question: 'Can you help with SEO and digital marketing?',
    answer: 'Absolutely! We offer comprehensive digital marketing services including SEO optimization, Google Ads management, Meta advertising, social media marketing, and content strategy. Our data-driven approach ensures maximum ROI for your marketing investment.',
  },
  {
    question: 'What makes Meta Minds different from other agencies?',
    answer: 'We combine technical excellence with strategic thinking. Unlike agencies that just build websites, we focus on creating digital experiences that drive real business results. Our team brings expertise in both development and marketing, ensuring your digital presence is optimized for growth.',
  },
];

const Home = () => {
  // Generate structured data
  const faqSchema = getFAQSchema(faqs);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: SITE_CONFIG.url },
  ]);

  return (
    <>
      <SEO 
        title="Meta Minds — Premier Digital Marketing & Website Development"
        description="Meta Minds builds ultra-modern websites, advanced SEO, and ROI-driven digital marketing for growing brands. React, WordPress, Shopify experts."
        canonical={SITE_CONFIG.url}
        structuredData={[faqSchema, breadcrumbSchema]}
        keywords={['digital marketing', 'web development', 'SEO agency', 'React development', 'WordPress', 'Shopify']}
      />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated 3D Background */}
        <HeroBackground />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border text-sm text-muted-foreground mb-6">
                <Sparkles className="w-4 h-4 text-primary" />
                Premier Digital Agency
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              Build Websites That{' '}
              <span className="text-gradient-glow">Dominate</span>{' '}
              Your Market
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            >
              We craft ultra-modern websites and ROI-driven digital marketing strategies 
              that transform brands into industry leaders.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/contact">
                <Button size="lg" variant="cta" className="px-8 h-12">
                  Book Strategy Call
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="h-12 px-8 border-border hover:bg-muted/50">
                  View Our Work
                  <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners/Clients Marquee */}
      <section className="py-12 border-y border-border bg-muted/10 overflow-hidden">
        <div className="mb-6">
          <AnimatedSection className="text-center">
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
              Trusted by industry leaders
            </p>
          </AnimatedSection>
        </div>
        <LogoMarquee logos={clientLogos} speed={25} />
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b border-border bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1} className="text-center">
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl lg:text-4xl font-heading font-bold text-gradient mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Services That <span className="text-gradient-glow">Drive Growth</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From stunning websites to powerful marketing strategies, we deliver results that matter.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} index={index} />
            ))}
          </div>

          <AnimatedSection delay={0.4} className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg" className="border-primary/50 hover:bg-primary/10">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Portfolio Showcase Section */}
      <PortfolioShowcase />

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/20 border-y border-border overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Trusted by <span className="text-gradient-glow">Growing Brands</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See what our clients have to say about working with Meta Minds.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <TestimonialsCarousel testimonials={testimonials} />
          </AnimatedSection>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <NewsletterSignup />
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 lg:py-24 bg-muted/20 border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Frequently Asked <span className="text-gradient-glow">Questions</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Got questions? We've got answers. If you can't find what you're looking for, feel free to reach out.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="glass-card rounded-xl px-6 border-border data-[state=open]:border-primary/30 transition-colors"
                  >
                    <AccordionTrigger className="text-left font-heading font-semibold hover:text-primary transition-colors py-5 [&[data-state=open]>svg]:text-primary">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link to="/contact">
              <Button variant="outline" className="border-primary/50 hover:bg-primary/10">
                Contact Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 border-t border-border">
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
                  Ready to <span className="text-gradient-glow">Transform</span> Your Brand?
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8 transition-colors duration-300">
                  Let's discuss how we can help you achieve your digital goals with a free strategy session.
                </p>
                <Link to="/contact">
                  <Button size="lg" variant="cta" className="px-8 h-12">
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

export default Home;
