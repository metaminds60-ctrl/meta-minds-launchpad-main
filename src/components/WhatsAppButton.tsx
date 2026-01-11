import { motion } from "framer-motion";

const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      
      {/* Chat Bubble */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="hidden md:flex bg-[#1f1f1f]/90 backdrop-blur-xl text-white px-4 py-2 rounded-full shadow-lg border border-white/10"
      >
        Chat on WhatsApp
      </motion.div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/923450020885"
        target="_blank"
        rel="noopener noreferrer"
      >
        <motion.div
          className="relative w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
        >
          {/* Glow Layer */}
          <div className="absolute inset-0 rounded-full bg-[#25D366] blur-xl opacity-40 animate-pulse" />

          {/* Button */}
          <div className="relative z-10 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-xl">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
              alt="WhatsApp"
              className="w-7 h-7"
            />
          </div>
        </motion.div>
      </a>
    </div>
  );
};

export default WhatsAppButton;
