import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Instagram, 
  Twitter, 
  Facebook,
  ArrowUpRight
} from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Web Development', href: '/services#web-development' },
    { name: 'SEO Optimization', href: '/services#seo' },
    { name: 'Digital Marketing', href: '/services#digital-marketing' },
    { name: 'Social Media', href: '/services#social-media' },
    { name: 'Google & Meta Ads', href: '/services#ads' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
  resources: [
    { name: 'Digital Products', href: '/digital-product' },
    { name: 'Marketing Course', href: '/services#course' },
    { name: 'Case Studies', href: '/portfolio' },
    { name: 'Free Consultation', href: '/contact' },
  ],
};

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/metaminds' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/metaminds' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/metaminds' },
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/metaminds' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background-secondary border-t border-border">
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial-gradient opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-14"> {/* SLIMMED */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-block mb-4 group">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="relative"
                >
                  <h2 className="text-2xl font-heading font-bold tracking-tight text-white">
                    Meta Minds
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Premier Digital Agency
                  </p>
                </motion.div>
              </Link>

              <p className="text-muted-foreground mb-5 max-w-sm leading-relaxed">
                Building ultra-modern websites and ROI-driven digital marketing strategies 
                for brands that want to dominate their market.
              </p>

              {/* Trust Icons */}
              <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-muted/40 border border-border text-muted-foreground">
                  Google Partner
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-muted/40 border border-border text-muted-foreground">
                  Meta Ads
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-muted/40 border border-border text-muted-foreground">
                  Shopify Expert
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                <a 
                  href="mailto:hello@metaminds.online" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail size={18} className="text-primary" />
                  <span>hello@metaminds.online</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a 
                  href="tel:+1234567890" 
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Phone size={18} className="text-primary" />
                  <span>+92 (345) 0020-885</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin size={18} className="text-primary" />
                  <span>Global — Remote First</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary hover:bg-muted transition-colors"
                    aria-label={social.name}
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Services</h3>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group">
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group">
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-heading font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.name}>
                    <Link to={link.href} className="text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 group">
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Meta Minds. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="hover:text-primary transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
