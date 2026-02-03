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

import mIcon from '@/assets/m-icon.png'; // ✅ M ICON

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
  { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/mian-mujahid/' },
  { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/metaminds_0fficial/' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/metaminds' },
  { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/TheMetaMinds/' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-background-secondary border-t border-border">
      {/* Background glow */}
      <div className="absolute inset-0 bg-radial-gradient opacity-25 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Main Footer */}
        <div className="py-10 lg:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

            {/* Brand */}
            <div className="lg:col-span-2">
              <Link to="/" className="inline-block mb-4 group">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className="flex items-center gap-3"
                >
                  {/* M ICON */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full blur-lg bg-primary/30 group-hover:bg-primary/50 transition" />
                    <img
                      src={mIcon}
                      alt="Meta Minds"
                      className="relative w-10 h-10 object-contain"
                    />
                  </div>

                  {/* Brand Text */}
                  <div>
                    <h2 className="text-xl font-heading font-bold tracking-tight text-white">
                      Meta Minds
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Smart Digital Growth Starts Here
                    </p>
                  </div>
                </motion.div>
              </Link>

              <p className="text-muted-foreground mb-5 max-w-sm leading-relaxed">
                Building ultra-modern websites and ROI-driven digital marketing strategies 
                for brands that want to dominate their market.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {['Google Partner', 'Meta Ads', 'Shopify Expert'].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-muted/40 border border-border text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Contact */}
              <div className="space-y-3">
                <a href="mailto:hello@metaminds.online" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition group">
                  <Mail size={18} className="text-primary" />
                  <span>hello@metaminds.online</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" />
                </a>

                <a href="tel:+923450020885" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition group">
                  <Phone size={18} className="text-primary" />
                  <span>+92 (345) 0020-885</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100" />
                </a>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <MapPin size={18} className="text-primary" />
                  <span>Global — Remote First</span>
                </div>
              </div>

              {/* Social */}
              <div className="flex items-center gap-3 mt-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2.5 rounded-xl bg-muted/50 text-muted-foreground hover:text-primary hover:bg-muted transition"
                  >
                    <social.icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Services */}
            <FooterColumn title="Services" links={footerLinks.services} />
            <FooterColumn title="Company" links={footerLinks.company} />
            <FooterColumn title="Resources" links={footerLinks.resources} />

          </div>
        </div>

        {/* Bottom */}
        <div className="py-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Meta Minds. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/privacy-policy" className="hover:text-primary">Privacy Policy</Link>
            <Link to="/terms-of-service" className="hover:text-primary">Terms of Service</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

/* Reusable column */
const FooterColumn = ({ title, links }: any) => (
  <div>
    <h3 className="font-heading font-semibold text-foreground mb-4">{title}</h3>
    <ul className="space-y-3">
      {links.map((link: any) => (
        <li key={link.name}>
          <Link to={link.href} className="text-muted-foreground hover:text-primary transition inline-flex items-center gap-1 group">
            {link.name}
            <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100" />
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default Footer;
