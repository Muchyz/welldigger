import hydrogeologicalSurvey from "../assets/gallery/hydrogeological-survey.jpg";
import environmentalImpactAssessment from "../assets/gallery/environmental-impact-assessment.jpg";
import boreholeDrilling from "../assets/gallery/borehole-drilling.jpg";
import steelTowerTank from "../assets/gallery/steel-tower-tank.jpg";
import pumpProduct from "../assets/gallery/pump-product.jpg";
import testPumping from "../assets/gallery/test-pumping.jpg";
import boreholeSolarization1 from "../assets/gallery/borehole-solarization-1.jpg";
import filtrationSystem from "../assets/gallery/filtration-system.jpg";

export const services = [
  {
    slug: "hydrogeological-survey",
    name: "Hydrogeological Survey",
    description:
      "Detailed geological and geophysical investigations to identify the most viable groundwater locations. Our surveys guide efficient borehole drilling and ensure optimal water yield.",
    photo: hydrogeologicalSurvey,
    price: "KES 45,000",
    originalPrice: "KES 50,000",
    priceNote: "Precise and accurate pricing",
  },
  {
    slug: "environmental-impact-assessment",
    name: "Environmental Impact Assessment",
    description:
      "Professional environmental assessments to ensure your borehole or water project is safe, compliant, and sustainable for the surrounding environment and community.",
    photo: environmentalImpactAssessment,
    price: null,
    originalPrice: null,
    priceNote: "Contact us for a quote",
  },
  {
    slug: "borehole-drilling",
    name: "Borehole Drilling",
    description:
      "Expert borehole drilling services using modern rigs and skilled personnel, ensuring accurate depth targeting and high-quality casing installations for long-lasting water supply.",
    photo: boreholeDrilling,
    price: "KES 6,500",
    originalPrice: "KES 7,500",
    priceNote: "Per meter",
  },
  {
    slug: "borehole-equipping",
    name: "Borehole Equipping",
    description:
      "Complete borehole equipping services including pump installation, water pipe systems, and all fittings needed to bring your borehole into full operation.",
    photo: pumpProduct,
    price: null,
    originalPrice: null,
    priceNote: "Contact us for a quote",
  },
  {
    slug: "test-pumping",
    name: "Test Pumping",
    description:
      "Professional test pumping to determine the sustainable yield of your borehole, ensuring reliable water supply capacity before full installation and use.",
    photo: testPumping,
    price: "KES 90,000",
    originalPrice: "KES 120,000",
    priceNote: "To determine borehole yield",
  },
  {
    slug: "borehole-solarization",
    name: "Borehole Solarization",
    description:
      "We design and implement energy-efficient solar-powered water solutions, reducing operational costs while providing a reliable, eco-friendly power source for your borehole.",
    photo: boreholeSolarization1,
    price: "KES 35",
    originalPrice: "KES 45",
    priceNote: "Solar panel price per Watt",
  },
  {
    slug: "water-rectification-treatment",
    name: "Water Ratification and Treatment",
    description:
      "Comprehensive water treatment and purification systems to ensure the water from your borehole is clean, safe, and suitable for domestic, commercial, or institutional use.",
    photo: filtrationSystem,
    price: null,
    originalPrice: null,
    priceNote: "Contact us for a quote",
  },
  {
    slug: "steel-tower-tank-construction",
    name: "Steel Tower and Tank Construction",
    description:
      "Sturdy steel water tower and tank construction, engineered for durability and reliable water storage and distribution across residential, commercial, and institutional properties.",
    photo: steelTowerTank,
    price: "KES 2,950,000",
    originalPrice: null,
    priceNote: "Full construction package",
  },
];
