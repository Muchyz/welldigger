import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import brickLining from "../../assets/gallery/brick-lining.jpg";
import towerWelding from "../../assets/gallery/tower-welding.jpg";
import waterFlow from "../../assets/gallery/water-flow.jpg";

const heroImages = [brickLining, towerWelding, waterFlow];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden" style={{ height: "calc(100svh - 72px)" }}>
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.img
            key={index}
            src={heroImages[index]}
            alt="Well digging and water works project"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(14,42,71,0.6) 0%, rgba(14,42,71,0.35) 45%, rgba(14,42,71,0.1) 100%)" }} />
      </div>

      <div className="relative z-10 h-full flex flex-col justify-end px-4 pb-10">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-2 mb-2">
          <span className="w-5 h-[2px] bg-brandblue flex-shrink-0" />
          <span className="text-sky font-bold uppercase tracking-widest text-xs">Kakamega, Kenya</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-extrabold text-white tracking-tight leading-none mb-3"
          style={{ fontSize: "clamp(1.8rem, 8vw, 2.8rem)" }}
        >
          Water Solutions,<br /><span className="text-brandblue">Done Right.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-200 text-sm mb-5 max-w-md">
          Well digging, pump installation, tower construction, piping, and stone blasting — trusted water works across Kakamega.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex gap-2">
          <Link to="/contact" className="flex-1 flex items-center justify-center gap-1 bg-brandblue text-white font-bold rounded-lg py-3 text-sm">
            Free Quote <ArrowRight size={14} />
          </Link>
          <a href="tel:0742504875" className="flex-1 flex items-center justify-center gap-1 border border-white/30 bg-white/10 text-white font-semibold rounded-lg py-3 text-sm">
            <Phone size={14} /> Call Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
