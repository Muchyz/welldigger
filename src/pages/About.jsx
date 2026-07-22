import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/ui/SectionHeading.jsx";

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Professional Well Diggers and Water Works Company</title>
        <meta name="description" content="Trusted well digging and water works company based in Kakamega, Kenya." />
      </Helmet>
      <div className="section-pad max-w-4xl mx-auto">
        <SectionHeading eyebrow="Our Story" title="About Us" />
        <p className="text-slate mb-4">
          Professional Well Diggers and Water Works Company is based in Kakamega, committed to serving our community by giving access to clean water and making lives better. Water is life.
        </p>
        <p className="text-slate">
          We offer well digging, well deepening, pump installation, tower construction, piping work, and stone blasting — reliable water solutions for homes, farms, and institutions.
        </p>
      </div>
    </>
  );
}
