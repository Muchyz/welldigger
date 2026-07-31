import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronRight } from "lucide-react";

const quickLinks = [
  { to: "/about", label: "About Us" },
  { to: "/#why-choose-us", label: "Why Choose Us" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/areas-we-serve", label: "Areas We Serve" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms & Conditions" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white relative">
      <div className="h-1 w-full bg-gradient-to-r from-brandblue via-sky to-brandblue" />

      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16 grid gap-10 md:gap-12 md:grid-cols-3">
        <div className="text-center md:text-left pb-8 md:pb-0 border-b border-white/10 md:border-0">
          <span className="font-extrabold text-xl block mb-3">Professional Primeset Drilling & Supplies</span>
          <p className="text-sm text-gray-300 leading-relaxed max-w-xs mx-auto md:max-w-none md:mx-0">
            We offer complete water and energy solutions — from hydrogeological surveys and borehole drilling to solarization and water treatment.
          </p>
          <div className="mt-4">
            <a
              href="https://wa.me/254729840436"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center transition hover:scale-110"
              style={{ background: "#25D366" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61552151544522"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center transition hover:scale-110 ml-3"
              style={{ background: "#1877F2" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.891h-2.33v6.987C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sky uppercase tracking-wide text-sm">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-gray-300">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center gap-1.5 hover:text-white hover:translate-x-1 transition-all duration-200">
                  <ChevronRight size={14} className="text-brandblue" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-sky uppercase tracking-wide text-sm">Contact Us</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li className="flex items-center gap-3">
              <span className="bg-white/10 p-2 rounded-full"><Phone size={15} className="text-sky" /></span>
              0729 840436
            </li>
            <li className="flex items-center gap-3">
              <span className="bg-white/10 p-2 rounded-full"><Mail size={15} className="text-sky" /></span>
              primesetsupplies@gmail.com
            </li>
            <li className="flex items-start gap-3">
              <span className="bg-white/10 p-2 rounded-full mt-0.5"><MapPin size={15} className="text-sky" /></span>
              Nairobi, Kenya
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 text-center text-xs text-gray-400 py-5">
        <div className="mb-5 flex flex-col items-center gap-2">
          <p className="text-gray-600 text-xs tracking-widest uppercase">Crafted with ♥ by</p>
          <a
            href="https://muchyz.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative overflow-hidden flex items-center gap-2 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 hover:scale-105 hover:shadow-lg"
            style={{
              background: "linear-gradient(90deg, #0E2A47, #1e4976, #0E2A47)",
              border: "1px solid rgba(56,189,248,0.5)",
              color: "#38BDF8",
              boxShadow: "0 0 16px rgba(56,189,248,0.25), inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="#38BDF8"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            Muchyz Digital Agency
          </a>
        </div>
        © {new Date().getFullYear()} Primeset Drilling & Supplies. All rights reserved.
      </div>
    </footer>
  );
}
