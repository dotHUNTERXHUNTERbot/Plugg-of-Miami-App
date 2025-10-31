import { useEffect } from "react";
import { motion } from "framer-motion";
import logoImage from "@assets/IMG_20251030_112532_1761926276660.jpg";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-secondary via-secondary/90 to-primary/20" data-testid="splash-screen">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeOut",
        }}
        className="flex flex-col items-center"
      >
        <motion.img
          src={logoImage}
          alt="Plugg of Miami"
          className="w-64 h-64 object-contain"
          animate={{
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 0.5,
            duration: 0.8,
          }}
          className="mt-8 text-center"
        >
          <h1 className="text-4xl font-bold text-primary mb-2">PLUGG</h1>
          <p className="text-xl text-accent font-semibold">OF MIAMI</p>
          <p className="text-sm text-primary-foreground mt-4">Exotic Car & Yacht Rentals</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
