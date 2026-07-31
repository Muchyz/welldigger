import { Droplet, Shield, Clock, MapPin } from "lucide-react";

const points = [
  {
    icon: Droplet,
    title: "Complete Water Solutions",
    description: "From survey to solarization — we handle every stage of your water and energy project.",
  },
  {
    icon: Shield,
    title: "Professional & Compliant",
    description: "Environmental assessments and quality standards built into every project we undertake.",
  },
  {
    icon: Clock,
    title: "Reliable Turnaround",
    description: "Clear timelines from site assessment through final installation and handover.",
  },
  {
    icon: MapPin,
    title: "Nairobi & Nationwide",
    description: "Serving Nairobi and all 47 counties in Kenya for water and energy projects.",
  },
];

export default function WhyChooseUs() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto px-4">
      {points.map((p, i) => {
        const Icon = p.icon;
        return (
          <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 text-center">
            <div className="w-12 h-12 rounded-full bg-brandblue/10 flex items-center justify-center mx-auto mb-4">
              <Icon size={22} className="text-brandblue" />
            </div>
            <h3 className="font-bold text-navy mb-2">{p.title}</h3>
            <p className="text-sm text-slate">{p.description}</p>
          </div>
        );
      })}
    </div>
  );
}
