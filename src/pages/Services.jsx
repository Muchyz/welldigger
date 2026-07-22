import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";
import ServicesGrid from "../components/sections/ServicesGrid.jsx";

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Professional Well Digger & Water Works</title>
        <meta name="description" content="Well digging, pump installation, tower construction, piping work and stone blasting services in Kakamega." />
      </Helmet>
      <div className="section-pad max-w-6xl mx-auto">
        <SectionHeading eyebrow="What We Offer" title="Our Services" subtitle="Complete water works solutions, done professionally." />
        <ServicesGrid />
      </div>
    </>
  );
}
