import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Blog", path: "/blog" },
    { name: "Digital Product", path: "/digital-product" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-primary/20"
    >
      <nav className="container mx-auto px-6 py-2">
        <div className="flex items-center justify-between">

          {/* LOGO (LEFT) */}
          <Link to="/" className="flex items-center">
            <motion.img
  src={logo}
  alt="Meta Minds Logo"
  className="w-20 h-20 md:w-24 md:h-24 object-contain"
  animate={{
    y: [0, -3, 0],
    filter: [
      "drop-shadow(0 0 8px rgba(0,255,255,0.5))",
      "drop-shadow(0 0 16px rgba(0,255,255,0.8))",
      "drop-shadow(0 0 8px rgba(0,255,255,0.5))",
    ],
  }}
  transition={{
    duration: 3.5,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  whileHover={{
    scale: 1.06,
    filter: "drop-shadow(0 0 28px rgba(0,255,255,1))",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
    },
  }}
/>

          </Link>

          {/* CENTER NAV */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative text-sm font-medium transition-all duration-300 ${
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {item.name}
                {location.pathname === item.path && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA BUTTON (RIGHT) */}
          <div className="hidden md:flex items-center">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-full text-black bg-gradient-to-r from-primary to-secondary shadow-lg overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300" />
              Book Strategy Call
            </motion.a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 rounded-lg bg-background/95 backdrop-blur-md"
            >
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-foreground hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="block mt-2 mx-4 mb-4 text-center py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-black font-semibold"
              >
                Book Strategy Call
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
};

export default Navbar;
