import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-white"
        >
          <div className="relative w-20 h-20 flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute rounded-full border-2"
                style={{ borderColor: "#0077B6" }}
                initial={{ width: 20, height: 20, opacity: 0.8 }}
                animate={{ width: 80, height: 80, opacity: 0 }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  delay: i * 0.4,
                  ease: "easeOut",
                }}
              />
            ))}
            <div
              className="w-4 h-4 rounded-full"
              style={{ background: "#0077B6" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
