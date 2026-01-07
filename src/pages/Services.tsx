import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Code, Search, TrendingUp, Share2, Target, Palette, 
  GraduationCap, Settings, FileText, ArrowRight, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
  {
    id: 'web-development',
    icon: Code,
    title: 'Web Development',
    subtitle: 'React, Next.js, WordPress & Shopify',
    description: 'We build lightning-fast, SEO-optimized websites that convert visitors into customers using modern technologies.',
    benefits: ['Custom React & Next.js applications', 'WordPress theme development', 'Shopify store setup & customization', 'Mobile-responsive design', 'Performance optimization', 'Ongoing maintenance & support'],
  },
  {
    id: 'seo',
    icon: Search,
    title: 'SEO Optimization',
    subtitle: 'Technical SEO & Content Strategy',
    description: 'Dominate search rankings with our comprehensive SEO services that drive organic traffic and qualified leads.',
    benefits: ['Technical SEO audits', 'Keyword research & strategy', 'On-page optimization', 'Content strategy & creation', 'Link building campaigns', 'Monthly performance reports'],
  },
  {
    id: 'digital-marketing',
    icon: TrendingUp,
    title: 'Digital Marketing',
    subtitle: 'Strategy, Funnels & Analytics',
    description: 'Data-driven marketing strategies that maximize your ROI and build sustainable growth for your business.',
    benefits: ['Marketing strategy development', 'Sales funnel optimization', 'Email marketing campaigns', 'Conversion rate optimization', 'Analytics & tracking setup', 'A/B testing & experimentation'],
  },
  {
    id: 'social-media',
    icon: Share2,
    title: 'Social Media Management',
    subtitle: 'Brand Building & Engagement',
    description: 'Build a powerful social media presence that engages your audience and drives brand awareness.',
    benefits: ['Content calendar planning', 'Post creation & scheduling', 'Community management', 'Influencer partnerships', 'Social media advertising', 'Performance analytics'],
  },
  {
    id: 'ads',
    icon: Target,
    title: 'Google & Meta Ads',
    subtitle: 'PPC Management & Optimization',
    description: 'High-ROI paid advertising campaigns with precise targeting, compelling creatives, and detailed tracking.',
    benefits: ['Google Ads management', 'Meta (Facebook/Instagram) Ads', 'Retargeting campaigns', 'Ad creative development', 'Landing page optimization', 'Conversion tracking setup'],
  },
  {
    id: 'design',
    icon: Palette,
    title: 'Graphic Designing',
    subtitle: 'Branding & UI Design',
    description: 'Stunning visual designs and cohesive branding that captures your essence and resonates with your audience.',
    benefits: ['Logo & brand identity', 'UI/UX design', 'Marketing collateral', 'Social media graphics', 'Presentation design', 'Print design'],
  },
  {
    id: 'course',
    icon: GraduationCap,
    title: 'Digital Marketing Course',
    subtitle: 'Learn From Industry Experts',
    description: 'Master digital marketing with our comprehensive course covering SEO, ads, social media, and more.',
    benefits: ['Self-paced learning', 'Real-world projects', 'Expert mentorship', 'Certificate of completion', 'Lifetime access', 'Community support'],
  },
  {
    id: 'software',
    icon: Settings,
    title: 'Custom Software Development',
    subtitle: 'Tailored Solutions',
    description: 'Bespoke software solutions designed to streamline your operations and solve unique business challenges.',
    benefits: ['Custom web applications', 'API development & integration', 'Database design', 'Automation solutions', 'SaaS development', 'Maintenance & scaling'],
  },
  {
    id: 'content',
    icon: FileText,
    title: 'Content Writing',
    subtitle: 'SEO-Optimized Copy',
    description: 'Compelling content that engages your audience, establishes authority, and drives organic traffic.',
    benefits: ['Blog posts & articles', 'Website copywriting', 'Product descriptions', 'Email sequences', 'Case studies', 'Whitepapers & ebooks'],
  },
];

const Services = () => {
  return (
    <>
      <SEO 
        title="Our Services — Web Development, SEO & Digital Marketing"
        description="Explore Meta Minds services: Web Development (React, WordPress, Shopify), SEO, Digital Marketing, Social Media, PPC Ads, and more."
        canonical="https://metaminds.online/services"
      />

      {/* Hero */}
      <section className="py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h1 className="font-heading text-4xl lg:text-6xl font-bold mb-6">
              Services That <span className="text-gradient">Deliver Results</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              From stunning websites to powerful marketing strategies, we provide end-to-end digital solutions for growing brands.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <AnimatedSection key={service.id} delay={0.1}>
                <div 
                  id={service.id}
                  className="scroll-mt-24 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                >
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="inline-flex p-3 rounded-xl bg-gradient-primary mb-6">
                      <service.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-2">{service.title}</h2>
                    <p className="text-primary font-medium mb-4">{service.subtitle}</p>
                    <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                    <Link to="/contact">
                      <Button className="bg-gradient-primary text-primary-foreground">
                        Get Started <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                  <div className={`glass-card p-6 lg:p-8 rounded-2xl ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="font-heading font-semibold text-lg mb-4">What's Included</h3>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-muted/20 border-t border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Book a free consultation to discuss your project and discover how we can help.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-gradient-primary text-primary-foreground font-semibold px-8">
                Book Strategy Call <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default Services;
