import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  return (
    <div className="relative bg-brandblue text-white text-center py-16 px-6 overflow-hidden">
      <div className="relative max-w-xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Need Water Works Done Right?</h2>
        <p className="mb-7 text-white/90">Talk to us today for a fast, transparent quote.</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Link to="/contact" className="flex items-center justify-center gap-2 bg-white text-brandblue font-bold rounded-lg px-6 py-3 text-sm hover:bg-gray-100 transition shadow-sm">
            Get a Free Quote <ArrowRight size={16} />
          </Link>
          <a href="tel:0742504875" className="flex items-center justify-center gap-2 border-2 border-white text-white font-semibold rounded-lg px-6 py-3 text-sm hover:bg-white hover:text-brandblue transition">
            <Phone size={16} /> Call Now
          </a>
        </div>
      </div>
    </div>
  );
}
