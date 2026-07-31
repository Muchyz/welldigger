import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowRight, Home, Info, Sparkles, Wrench, Image, Mail, Quote, MapPin, Droplet } from "lucide-react";


const mainLinks = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/#why-choose-us", label: "Why Choose Us", icon: Sparkles },
  { to: "/services", label: "Services", icon: Wrench },
  { to: "/gallery", label: "Gallery", icon: Image },
  { to: "/testimonials", label: "Testimonials", icon: Quote },
  { to: "/areas-we-serve", label: "Areas We Serve", icon: MapPin },
  { to: "/contact", label: "Contact", icon: Mail },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="flex items-center justify-between px-4 md:px-8 py-3 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 flex-shrink-0" onClick={() => setOpen(false)}>
          <span className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#0077B6" }}>
            <Droplet size={18} className="text-white" fill="white" />
          </span>
          <span className="font-extrabold text-lg tracking-tight leading-none">
            <span style={{ color: "#0E2A47" }}>Primeset</span>
            <span style={{ color: "#0077B6" }}> Drilling & Supplies</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {mainLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `hover:text-brandblue transition ${isActive ? "text-brandblue" : "text-navy"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a href="tel:0729840436" className="btn-outline text-sm">
            <Phone size={16} /> Call Now
          </a>
          <Link to="/contact" className="btn-primary text-sm">
            Get a Free Quote
          </Link>
        </div>

        <button className="lg:hidden text-navy" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
              className="lg:hidden fixed top-0 right-0 h-full w-[78%] max-w-xs bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <span className="font-extrabold text-navy text-sm">Primeset Drilling & Supplies</span>
                <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-navy">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-1">
                {mainLinks.map((l) => {
                  const Icon = l.icon;
                  return (
                    <NavLink
                      key={l.to}
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition ${
                          isActive ? "bg-brandblue/10 text-brandblue" : "text-navy hover:bg-gray-50"
                        }`
                      }
                    >
                      <Icon size={18} className="flex-shrink-0" />
                      {l.label}
                    </NavLink>
                  );
                })}
              </div>

              <div className="px-5 py-4 border-t border-gray-100 flex flex-col gap-2 bg-gray-50/50">
                <a
                  href="tel:0729840436"
                  className="flex items-center justify-center gap-2 border border-navy/20 text-navy font-semibold rounded-lg py-2.5 text-sm"
                  onClick={() => setOpen(false)}
                >
                  <Phone size={16} /> Call Now
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-brandblue text-white font-bold rounded-lg py-2.5 text-sm"
                  onClick={() => setOpen(false)}
                >
                  Get a Free Quote <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
