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
          <div className="mt-4 flex items-center justify-center md:justify-start gap-3">
            <a
              href="tel:+254729840436"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center transition hover:scale-110"
              style={{ background: "#0EA5E9" }}
              aria-label="Call us"
            >
              <Phone size={16} className="text-white" />
            </a>
            <a
              href="https://wa.me/254729840436"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center transition hover:scale-110"
              style={{ background: "#25D366" }}
              aria-label="WhatsApp us"
            >
              <svg width="18" height="18" viewBox="0 0 32 32" fill="white">
                <path d="M16.001 3C9.107 3 3.5 8.607 3.5 15.5c0 2.36.652 4.567 1.784 6.457L3 29l7.24-2.245A12.44 12.44 0 0 0 16.001 28C22.895 28 28.5 22.393 28.5 15.5S22.895 3 16.001 3zm0 22.75a10.2 10.2 0 0 1-5.24-1.44l-.376-.223-4.02 1.246 1.267-3.912-.245-.4a10.19 10.19 0 0 1-1.637-5.52c0-5.652 4.6-10.25 10.25-10.25s10.25 4.598 10.25 10.25-4.598 10.25-10.249 10.25zm5.615-7.615c-.308-.154-1.82-.898-2.102-1.001-.282-.103-.487-.154-.692.154-.205.308-.795.999-.974 1.204-.18.205-.36.23-.667.077-.308-.154-1.301-.48-2.478-1.53-.916-.816-1.535-1.824-1.714-2.132-.18-.308-.019-.475.135-.628.14-.14.308-.36.462-.54.154-.18.205-.308.308-.514.103-.205.052-.385-.026-.539-.077-.154-.692-1.668-.949-2.283-.251-.6-.505-.519-.692-.529-.18-.008-.385-.01-.59-.01-.205 0-.539.077-.821.385-.282.308-1.077 1.052-1.077 2.566 0 1.514 1.102 2.976 1.256 3.181.154.205 2.17 3.313 5.257 4.646.734.317 1.307.507 1.755.649.738.235 1.409.202 1.94.122.591-.088 1.82-.744 2.076-1.463.257-.719.257-1.334.18-1.463-.077-.128-.282-.205-.59-.359z"/>
              </svg>
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=100063521464176"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full inline-flex items-center justify-center transition hover:scale-110"
              style={{ background: "#1877F2" }}
              aria-label="Visit our Facebook page"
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
