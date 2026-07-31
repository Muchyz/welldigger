import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/ui/SectionHeading.jsx";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Primeset Drilling & Supplies</title>
        <meta name="description" content="Trusted water and energy solutions company based in Nairobi, Kenya." />
      </Helmet>
      <div className="section-pad max-w-4xl mx-auto">
        <SectionHeading eyebrow="Our Story" title="About Us" />
        <p className="text-slate mb-4">
          Primeset Drilling & Supplies is based in Nairobi, offering complete water and energy solutions across the country. We are committed to helping homes, schools, and institutions access clean, reliable water.
        </p>
        <p className="text-slate">
          We offer hydrogeological surveys, environmental impact assessments, borehole drilling, borehole equipping, test pumping, borehole solarization, water rectification and treatment, and steel tower and tank construction — complete water and energy solutions from site assessment to final installation.
        </p>
      </div>
    </>
  );
}
