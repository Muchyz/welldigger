import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";
import { MapPin } from "lucide-react";

const areas = [
  "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita-Taveta",
  "Garissa", "Wajir", "Mandera", "Marsabit", "Isiolo", "Meru",
  "Tharaka-Nithi", "Embu", "Kitui", "Machakos", "Makueni", "Nyandarua",
  "Nyeri", "Kirinyaga", "Murang'a", "Kiambu", "Turkana", "West Pokot",
  "Samburu", "Trans Nzoia", "Uasin Gishu", "Elgeyo-Marakwet", "Nandi", "Baringo",
  "Laikipia", "Nakuru", "Narok", "Kajiado", "Kericho", "Bomet",
  "Kakamega", "Vihiga", "Bungoma", "Busia", "Siaya", "Kisumu",
  "Homa Bay", "Migori", "Kisii", "Nyamira", "Nairobi",
];

export default function AreasWeServe() {
  return (
    <>
      <Helmet>
        <title>Areas We Serve | Primeset Drilling & Supplies</title>
        <meta name="description" content="Primeset Drilling & Supplies serves Nairobi and all 47 counties across Kenya for borehole drilling, hydrogeological surveys, and water and energy solutions." />
      </Helmet>
    <div className="section-pad max-w-5xl mx-auto">
      <SectionHeading
        eyebrow="Coverage"
        title="Areas We Serve"
        subtitle="We travel across Nairobi and all 47 counties in Kenya for borehole drilling and water and energy projects."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        {areas.map((a) => (
          <div key={a} className="flex items-center gap-2 bg-offwhite rounded-lg p-4 shadow-sm">
            <MapPin className="text-brandblue" size={18} />
            <span className="font-medium text-navy">{a}</span>
          </div>
        ))}
      </div>

      <div className="bg-navy text-white rounded-xl p-6 text-center">
        <p className="text-gray-300 text-sm">
          Don't see your area listed? We regularly travel across the country for borehole drilling and water and energy projects — call or WhatsApp us on 0729 840436 to check availability.
        </p>
      </div>
    </div>
    </>
  );
}
