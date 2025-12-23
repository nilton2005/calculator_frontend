import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export const Background = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-bio-bg via-white to-bio-secondary/10" />
      
      {/* Animated Gradient Mesh - Only animate on client to avoid mismatch */}
      {isMounted && (
        <>
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
              opacity: [0.3, 0.5, 0.3] 
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-1/4 -right-1/4 w-2/3 h-2/3 bg-bio-secondary/20 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, -5, 5, 0],
              opacity: [0.2, 0.4, 0.2] 
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute -bottom-1/4 -left-1/4 w-2/3 h-2/3 bg-bio-primary/10 rounded-full blur-3xl"
          />
          
          {/* Floating Leaves (Parallax-like) */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "100vh", x: Math.random() * 100 + "vw", opacity: 0, rotate: 0 }}
              animate={{ 
                y: "-10vh", 
                x: (Math.random() * 20 - 10) + "vw", // Drift slightly
                opacity: [0, 0.4, 0],
                rotate: 360
              }}
              transition={{ 
                duration: 15 + Math.random() * 20, 
                repeat: Infinity, 
                delay: Math.random() * 20,
                ease: "linear"
              }}
              className="absolute text-bio-primary/20"
            >
              <Leaf size={24 + Math.random() * 24} />
            </motion.div>
          ))}
        </>
      )}
    </div>
  );
};
