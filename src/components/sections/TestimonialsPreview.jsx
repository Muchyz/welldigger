import { testimonials } from "../../data/testimonials.js";

export default function TestimonialsPreview() {
  return (
    <div className="flex flex-col gap-5 max-w-2xl mx-auto px-4">
      {testimonials.map((t, i) => (
        <div key={i} className="relative bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
          <div className="h-1 w-full bg-gradient-to-r from-brandblue via-yellow-400 to-brandblue" />
          <div className="p-5">
            <div className="flex gap-1 mb-3">
              {[...Array(5)].map((_, s) => (
                <svg key={s} width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              ))}
            </div>
            <p className="text-slate text-sm leading-relaxed mb-4 italic">"{t.quote}"</p>
            <div className="w-10 h-[2px] bg-brandblue mb-4" />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-sky flex items-center justify-center text-white font-extrabold text-sm">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-bold text-navy text-sm">{t.name}</p>
                <p className="text-xs font-semibold text-brandblue">{t.company}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
