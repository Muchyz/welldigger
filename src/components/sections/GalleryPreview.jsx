import { galleryPhotos } from "../../data/galleryPhotos.js";

export default function GalleryPreview() {
  const preview = galleryPhotos.slice(0, 6);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto px-4">
      {preview.map((p, i) => (
        <img
          key={i}
          src={p.src}
          alt={p.alt}
          className="w-full h-40 object-cover rounded-lg shadow-sm hover:opacity-90 transition"
        />
      ))}
    </div>
  );
}
