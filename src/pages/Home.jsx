import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import Hero from "../components/sections/Hero.jsx";
import WhyChooseUs from "../components/sections/WhyChooseUs.jsx";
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
        <title>Primeset Drilling & Supplies | Borehole Drilling Nairobi</title>
        <meta name="description" content="Hydrogeological surveys, borehole drilling, equipping, test pumping, solarization, and water treatment across Nairobi and Kenya. Call 0729 840436 for a free quote." />
      </Helmet>
      <Hero />

      <section className="section-pad bg-offwhite">
        <SectionHeading eyebrow="What We Do" title="Our Services" subtitle="Complete water and energy solutions for homes, schools, and institutions." />
        <ServicesGrid preview />
        <div className="text-center mt-8">
          <Button to="/services" variant="outline">View All Services</Button>
        </div>
      </section>

      <section id="why-choose-us" className="section-pad bg-white">
        <SectionHeading eyebrow="Why Choose Us" title="What Sets Us Apart" />
        <WhyChooseUs />
      </section>

      <section className="relative py-16 bg-gradient-to-br from-brandred to-red-800 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
        <div className="relative max-w-2xl mx-auto px-4">
          <div className="w-14 h-14 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-5">
            <MapPin className="text-white" size={26} />
          </div>
          <SectionHeading
            eyebrow="Coverage"
            title="Serving Nairobi & All of Kenya"
            subtitle="We travel across the country for borehole drilling and water and energy projects."
            light
          />
          <Link
            to="/areas-we-serve"
            className="inline-block mt-2 bg-white text-brandred font-semibold px-7 py-3 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
          >
            See All Areas We Serve →
          </Link>
        </div>
      </section>

      <section className="section-pad bg-white">
        <SectionHeading eyebrow="Our Work" title="Project Gallery" subtitle="A look at recent hydrogeological surveys, borehole drilling, and water works projects." />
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
