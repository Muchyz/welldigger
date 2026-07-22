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
        <title>Gallery | Professional Well Digger & Water Works</title>
        <meta name="description" content="Photos of our well digging, pump installation, and water works projects in Kakamega." />
      </Helmet>
      <div className="section-pad max-w-6xl mx-auto">
        <SectionHeading eyebrow="Our Work" title="Project Gallery" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryPhotos.map((p, i) => (
            <button key={i} onClick={() => setLightbox(p.src)} className="block">
              <img src={p.src} alt={p.alt} className="w-full h-48 object-cover rounded-lg hover:opacity-90 transition" />
            </button>
          ))}
        </div>
        {lightbox && (
          <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
            <button className="absolute top-6 right-6 text-white" onClick={() => setLightbox(null)}>
              <X size={32} />
            </button>
            <img src={lightbox} alt="Enlarged project" className="max-h-[85vh] rounded-lg" />
          </div>
        )}
      </div>
    </>
  );
}
