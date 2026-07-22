import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Hero from "../components/sections/Hero.jsx";
import ServicesGrid from "../components/sections/ServicesGrid.jsx";
import TestimonialsPreview from "../components/sections/TestimonialsPreview.jsx";
import GalleryPreview from "../components/sections/GalleryPreview.jsx";
import FAQ from "../components/sections/FAQ.jsx";
import CTA from "../components/sections/CTA.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import Button from "../components/ui/Button.jsx";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Well Digging & Water Works Kakamega | Professional Well Diggers</title>
        <meta name="description" content="Well digging, well deepening, pump installation, tower construction, piping and stone blasting in Kakamega. Call 0742 504875 for a free quote." />
      </Helmet>
      <Hero />

      <section className="section-pad bg-offwhite">
        <SectionHeading eyebrow="What We Do" title="Our Services" subtitle="Reliable water solutions for homes, farms, and institutions." />
        <ServicesGrid preview />
        <div className="text-center mt-8">
          <Button to="/services" variant="outline">View All Services</Button>
        </div>
      </section>

      <section className="pt-8 pb-4 bg-white text-center">
        <SectionHeading
          eyebrow="Coverage"
          title="Serving Kakamega & Western Kenya"
          subtitle="We travel across the region for well digging and water works."
        />
        <Link to="/areas-we-serve" className="text-brandblue font-semibold hover:underline">
          See all areas we serve →
        </Link>
      </section>

      <section className="section-pad bg-white">
        <SectionHeading eyebrow="Our Work" title="Project Gallery" subtitle="A look at recent well digging and water works projects." />
        <GalleryPreview />
        <div className="text-center mt-8">
          <Button to="/gallery" variant="outline">View Full Gallery</Button>
        </div>
      </section>

      <section className="section-pad bg-offwhite">
        <SectionHeading eyebrow="Client Feedback" title="What Our Clients Say" />
        <TestimonialsPreview />
        <div className="text-center mt-8">
          <Button to="/testimonials" variant="outline">Read More Testimonials</Button>
        </div>
      </section>

      <section className="section-pad bg-white">
        <SectionHeading title="Frequently Asked Questions" />
        <FAQ />
      </section>

      <CTA />
    </>
  );
}
