import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import hydrogeologicalSurvey from "../../assets/gallery/hydrogeological-survey.jpg";
import boreholeSolarization2 from "../../assets/gallery/borehole-solarization-2.jpg";
import steelTowerTank from "../../assets/gallery/steel-tower-tank.jpg";
import communityWaterAccess from "../../assets/gallery/community-water-access.jpg";

const heroImages = [hydrogeologicalSurvey, boreholeSolarization2, steelTowerTank, communityWaterAccess];

const services = [
  "Hydrogeological Surveys",
  "Borehole Drilling",
  "Test Pumping",
  "Pump Installation",
  "Solarization",
  "Tank Installation",
];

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

      <div className="relative z-10 h-full flex flex-col justify-end px-4 pb-28">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-2 mb-2">
          <span className="w-5 h-[2px] bg-brandblue flex-shrink-0" />
          <span className="text-sky font-bold uppercase tracking-widest text-xs">Nairobi, Kenya</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="font-extrabold text-white tracking-tight leading-none mb-3"
          style={{ fontSize: "clamp(1.8rem, 8vw, 2.8rem)" }}
        >
          Complete Water &<br /><span className="text-brandblue">Energy Solutions.</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-gray-200 text-sm mb-4 max-w-md">
          Top-notch, tailored solutions for every water and borehole need — from survey to solarization.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.32 }} className="flex flex-wrap gap-1.5 mb-5 max-w-md">
          {services.map((s) => (
            <span key={s} className="text-xs font-medium text-white bg-white/15 border border-white/20 rounded-full px-2.5 py-1 backdrop-blur-sm">
              {s}
            </span>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex gap-2">
          <Link to="/contact" className="flex-1 flex items-center justify-center gap-1 bg-brandblue text-white font-bold rounded-lg py-3 text-sm">
            Free Quote <ArrowRight size={14} />
          </Link>
          <a href="tel:+254729840436" className="flex-1 flex items-center justify-center gap-1 border border-white/30 bg-white/10 text-white font-semibold rounded-lg py-3 text-sm">
            <Phone size={14} /> Call
          </a>
          <a
            href="https://wa.me/254729840436"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-1 font-semibold rounded-lg py-3 text-sm text-white"
            style={{ background: "#25D366" }}
          >
            <svg width="14" height="14" viewBox="0 0 32 32" fill="white">
              <path d="M16.001 3C9.107 3 3.5 8.607 3.5 15.5c0 2.36.652 4.567 1.784 6.457L3 29l7.24-2.245A12.44 12.44 0 0 0 16.001 28C22.895 28 28.5 22.393 28.5 15.5S22.895 3 16.001 3zm0 22.75a10.2 10.2 0 0 1-5.24-1.44l-.376-.223-4.02 1.246 1.267-3.912-.245-.4a10.19 10.19 0 0 1-1.637-5.52c0-5.652 4.6-10.25 10.25-10.25s10.25 4.598 10.25 10.25-4.598 10.25-10.249 10.25zm5.615-7.615c-.308-.154-1.82-.898-2.102-1.001-.282-.103-.487-.154-.692.154-.205.308-.795.999-.974 1.204-.18.205-.36.23-.667.077-.308-.154-1.301-.48-2.478-1.53-.916-.816-1.535-1.824-1.714-2.132-.18-.308-.019-.475.135-.628.14-.14.308-.36.462-.54.154-.18.205-.308.308-.514.103-.205.052-.385-.026-.539-.077-.154-.692-1.668-.949-2.283-.251-.6-.505-.519-.692-.529-.18-.008-.385-.01-.59-.01-.205 0-.539.077-.821.385-.282.308-1.077 1.052-1.077 2.566 0 1.514 1.102 2.976 1.256 3.181.154.205 2.17 3.313 5.257 4.646.734.317 1.307.507 1.755.649.738.235 1.409.202 1.94.122.591-.088 1.82-.744 2.076-1.463.257-.719.257-1.334.18-1.463-.077-.128-.282-.205-.59-.359z"/>
            </svg> WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
