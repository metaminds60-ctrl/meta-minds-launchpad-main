import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Users, Target, Lightbulb, Rocket, Award, Heart,
  ArrowRight, CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import SEO from '@/components/SEO';
import AnimatedSection from '@/components/AnimatedSection';

const values = [
  { icon: Target, title: 'Results-Driven', description: 'Every strategy we craft is designed to deliver measurable ROI and real business growth.' },
  { icon: Lightbulb, title: 'Innovation First', description: 'We stay ahead of trends, using cutting-edge tech and creative solutions.' },
  { icon: Heart, title: 'Client-Centric', description: 'Your success is our success. We build lasting partnerships, not just projects.' },
  { icon: Rocket, title: 'Excellence', description: 'We hold ourselves to the highest standards in everything we deliver.' },
];

const team = [
  { name: 'Mian Mujahid', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face', bio: 'Digital marketing visionary with 10+ years of experience scaling brands.' },
  { name: 'Sarah Ahmed', role: 'Head of Development', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face', bio: 'Full-stack expert specializing in React, Next.js, and scalable architectures.' },
  { name: 'James Chen', role: 'SEO Director', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face', bio: 'Technical SEO specialist who has ranked 500+ websites on page one.' },
  { name: 'Emily Watson', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face', bio: 'Award-winning designer crafting memorable brand experiences.' },
];

const milestones = [
  { year: '2018', title: 'Founded', description: 'Meta Minds was born with a mission to transform digital marketing.' },
  { year: '2019', title: '50 Clients', description: 'Reached our first major milestone of 50 happy clients.' },
  { year: '2020', title: 'Global Expansion', description: 'Expanded services to clients across 15+ countries.' },
  { year: '2021', title: 'Team Growth', description: 'Grew our team to 20+ digital experts.' },
  { year: '2022', title: '100+ Projects', description: 'Delivered over 100 successful projects with 98% satisfaction.' },
  { year: '2023', title: 'Industry Recognition', description: 'Named Top 10 Digital Agency by Marketing Weekly.' },
  { year: '2024', title: 'AI Integration', description: 'Pioneered AI-powered marketing automation solutions.' },
];

const About = () => {
  return (
    <>
      <SEO 
        title="About Meta Minds — Premier Digital Marketing Agency"
        description="Learn about Meta Minds, a leading digital marketing agency founded by Mian Mujahid. We build ultra-modern websites and ROI-driven marketing strategies."
        canonical="https://metaminds.online/about"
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
              <Users className="w-4 h-4 text-primary" />
              About Us
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
            >
              We're Building the{' '}
              <span className="text-gradient">Future of Digital</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
            >
              Meta Minds is a premier digital marketing agency that combines creativity, 
              technology, and data-driven strategies to help brands dominate their markets.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 border-y border-border bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-6">
                Our <span className="text-gradient">Story</span>
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2018 by Mian Mujahid, Meta Minds emerged from a simple belief: 
                  every business deserves access to world-class digital marketing expertise.
                </p>
                <p>
                  What started as a one-person consultancy has grown into a full-service 
                  digital agency with a team of 20+ specialists across web development, 
                  SEO, paid advertising, and creative design.
                </p>
                <p>
                  Today, we've helped over 150 businesses across 15+ countries achieve 
                  their digital goals, generating millions in revenue for our clients 
                  through strategic, data-driven campaigns.
                </p>
              </div>
              <div className="flex flex-wrap gap-8 mt-8">
                {[
                  { value: '150+', label: 'Projects' },
                  { value: '15+', label: 'Countries' },
                  { value: '98%', label: 'Satisfaction' },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="text-3xl font-heading font-bold text-gradient">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl" />
                <div className="relative glass-card p-8 rounded-3xl">
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Award, label: 'Award-Winning Team' },
                      { icon: Rocket, label: 'Fast Delivery' },
                      { icon: Target, label: 'ROI Focused' },
                      { icon: Heart, label: 'Client-Centric' },
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/50"
                      >
                        <item.icon className="w-8 h-8 text-primary mb-2" />
                        <span className="text-sm font-medium">{item.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Our Core <span className="text-gradient">Values</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our clients.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="h-full p-6 rounded-2xl glass-card group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/25 transition-shadow">
                    <value.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 border-y border-border bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From humble beginnings to industry recognition — here's our story.
            </p>
          </AnimatedSection>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

            {milestones.map((milestone, index) => (
              <AnimatedSection key={milestone.year} delay={index * 0.1}>
                <motion.div
                  whileInView={{ opacity: 1, x: 0 }}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-gradient-primary md:-translate-x-1/2 z-10 shadow-lg shadow-primary/30" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="glass-card p-6 rounded-2xl">
                      <span className="text-primary font-heading font-bold text-lg">{milestone.year}</span>
                      <h3 className="font-heading text-xl font-semibold mt-1">{milestone.title}</h3>
                      <p className="text-muted-foreground text-sm mt-2">{milestone.description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The brilliant minds behind Meta Minds' success.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <AnimatedSection key={member.name} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl glass-card overflow-hidden"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                  </div>
                  <div className="p-6 -mt-12 relative">
                    <h3 className="font-heading text-xl font-semibold">{member.name}</h3>
                    <p className="text-primary text-sm font-medium">{member.role}</p>
                    <p className="text-muted-foreground text-sm mt-2">{member.bio}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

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
                  Ready to <span className="text-gradient">Work Together</span>?
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8 transition-colors duration-300">
                  Let's discuss how Meta Minds can help transform your digital presence.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="bg-gradient-primary text-primary-foreground font-semibold px-8 h-12">
                    Get In Touch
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

export default About;
