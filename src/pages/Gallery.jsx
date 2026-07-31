import { useState } from "react";
import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { X } from "lucide-react";
import { galleryPhotos } from "../data/galleryPhotos.js";

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <Helmet>
        <title>Gallery | Primeset Drilling & Supplies</title>
        <meta name="description" content="Photos of our hydrogeological surveys, borehole drilling, solarization, and water works projects." />
      </Helmet>
      <div className="section-pad max-w-6xl mx-auto">
        <SectionHeading eyebrow="Our Work" title="Project Gallery" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryPhotos.map((p, i) => (
            <button key={i} onClick={() => setLightbox(p)} className="block text-left">
              <img src={p.src} alt={p.alt} className="w-full h-48 object-cover rounded-lg hover:opacity-90 transition" />
              <p className="text-xs text-slate mt-1.5 leading-snug">{p.alt}</p>
            </button>
          ))}
        </div>
        {lightbox && (
          <div className="fixed inset-0 bg-black/80 z-50 flex flex-col items-center justify-center p-4" onClick={() => setLightbox(null)}>
            <button className="absolute top-6 right-6 text-white" onClick={() => setLightbox(null)}>
              <X size={32} />
            </button>
            <img src={lightbox.src} alt={lightbox.alt} className="max-h-[80vh] rounded-lg" />
            <p className="text-white text-sm mt-3 text-center max-w-md">{lightbox.alt}</p>
          </div>
        )}
      </div>
    </>
  );
}
