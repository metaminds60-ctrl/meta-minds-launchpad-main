import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import logo from '@/assets/logo.png';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Products', href: '/digital-product' },
  { name: 'About', href: '/about' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 will-change-transform overflow-visible ${
        isScrolled
          ? 'bg-background/55 backdrop-blur-[20px] border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.25)]'
          : 'bg-transparent'
      }`}
      style={{ backfaceVisibility: 'hidden' }}
    >
      {/* iOS-style Liquid Glass highlight layer */}
      {isScrolled && (
        <div
          className="pointer-events-none absolute inset-0
                     bg-gradient-to-b
                     from-white/10 via-white/5 to-transparent
                     opacity-70"
        />
      )}

      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 overflow-visible py-2">
        <div
          className={`flex items-center justify-between transition-all duration-300 overflow-visible ${
            isScrolled ? 'h-16 lg:h-20' : 'h-20 lg:h-24'
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center justify-center overflow-visible">
            <motion.img
              src={logo}
              alt="MetaMinds Logo"
              className={`object-contain will-change-transform transition-all duration-300 ${
                isScrolled
                  ? 'w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24'
                  : 'w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28'
              }`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: [1, 1.03, 1],
                filter: [
                  'drop-shadow(0 0 10px rgba(0,255,255,0.6)) drop-shadow(0 0 20px rgba(0,255,255,0.3))',
                  'drop-shadow(0 0 18px rgba(0,255,255,0.8)) drop-shadow(0 0 35px rgba(0,255,255,0.5))',
                  'drop-shadow(0 0 10px rgba(0,255,255,0.6)) drop-shadow(0 0 20px rgba(0,255,255,0.3))',
                ],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.2 },
                scale: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
                filter: { repeat: Infinity, duration: 2.5, ease: 'easeInOut' },
              }}
              whileHover={{
                scale: 1.08,
                filter:
                  'drop-shadow(0 0 25px rgba(0,255,255,1)) drop-shadow(0 0 45px rgba(0,255,255,0.7))',
                transition: { duration: 0.4, ease: 'easeOut' },
              }}
              style={{ backfaceVisibility: 'hidden' }}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="relative px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
              >
                {link.name}
                {location.pathname === link.href && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary" />
                )}
                <span className="absolute inset-0 rounded-lg bg-muted/0 group-hover:bg-muted/50 transition-colors" />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact">
              <Button variant="cta">
                Book Strategy Call
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-background/55 backdrop-blur-[20px] border-b border-white/10"
          >
            <div className="container mx-auto px-4 py-4 space-y-2">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.href}
                    className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                      location.pathname === link.href
                        ? 'bg-muted text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="pt-4"
              >
                <Link to="/contact" className="block">
                  <Button className="w-full bg-gradient-primary text-primary-foreground font-semibold">
                    Book Strategy Call
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
