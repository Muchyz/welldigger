import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";
import { MapPin } from "lucide-react";

const areas = [
  "Kakamega", "Bungoma", "Vihiga", "Siaya", "Busia", "Kisumu",
  "Webuye", "Mumias", "Butere", "Khwisero", "Malava", "Lugari",
];

export default function AreasWeServe() {
  return (
    <>
      <Helmet>
        <title>Areas We Serve | Well Digging Kakamega, Bungoma & Western Kenya</title>
        <meta name="description" content="Professional Well Diggers and Water Works Company serves Kakamega, Bungoma, Vihiga, Siaya and surrounding areas in Western Kenya." />
      </Helmet>
    <div className="section-pad max-w-5xl mx-auto">
      <SectionHeading
        eyebrow="Coverage"
        title="Areas We Serve"
        subtitle="We travel across Kakamega and Western Kenya for well digging and water works projects."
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
          Don't see your area listed? We regularly travel beyond our core coverage zone for well digging and water works — call or WhatsApp us on 0742 504875 to check availability.
        </p>
      </div>
    </div>
    </>
  );
}
