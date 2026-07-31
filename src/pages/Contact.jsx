import { useState } from "react";
import { Helmet } from "react-helmet-async";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(false);
    fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(e.target),
    })
      .then((res) => {
        if (res.ok) setSubmitted(true);
        else setError(true);
      })
      .catch(() => setError(true));
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Primeset Drilling & Supplies</title>
        <meta name="description" content="Request a free quote. Call 0729 840436. Based in Nairobi, Kenya." />
      </Helmet>
      <div className="section-pad max-w-6xl mx-auto">
        <SectionHeading eyebrow="Get In Touch" title="Contact & Request a Quote" />
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-bold text-navy text-lg mb-4">Quote Request</h3>
            {submitted ? (
              <p className="text-green-600 font-semibold">Thank you! We'll be in touch shortly.</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p className="text-red-600 font-semibold bg-red-50 border border-red-200 rounded-lg px-4 py-2">
                    Something went wrong. Please call us at 0729 840436.
                  </p>
                )}
                <input name="name" required placeholder="Full Name" className="w-full border rounded-lg px-4 py-2" />
                <input name="phone" required placeholder="Phone Number" className="w-full border rounded-lg px-4 py-2" />
                <select name="service" className="w-full border rounded-lg px-4 py-2">
                  <option value="">Service Needed</option>
                  <option>Hydrogeological Survey</option>
                  <option>Environmental Impact Assessment</option>
                  <option>Borehole Drilling</option>
                  <option>Borehole Equipping</option>
                  <option>Test Pumping</option>
                  <option>Borehole Solarization</option>
                  <option>Water Rectification and Treatment</option>
                  <option>Steel Tower and Tank Construction</option>
                </select>
                <input name="location" placeholder="Project Location" className="w-full border rounded-lg px-4 py-2" />
                <textarea name="message" placeholder="Additional Details" rows={4} className="w-full border rounded-lg px-4 py-2" />
                <button type="submit" className="btn-primary w-full justify-center">Submit Quote Request</button>
              </form>
            )}
          </div>

          <div>
            <h3 className="font-bold text-navy text-lg mb-4">Reach Us Directly</h3>
            <ul className="space-y-4 mb-8 text-slate">
              <li className="flex items-center gap-3"><Phone className="text-brandblue" /> 0729 840436</li>
              <li className="flex items-center gap-3"><Mail className="text-brandblue" /> primesetsupplies@gmail.com</li>
              <li className="flex items-start gap-3"><MapPin className="text-brandblue mt-1" /> Nairobi, Kenya</li>
            </ul>
            <div className="rounded-xl overflow-hidden shadow-md h-64">
              <iframe
                title="Location"
                className="w-full h-full"
                loading="lazy"
                src="https://maps.google.com/maps?q=Nairobi%20Kenya&t=&z=12&ie=UTF8&iwloc=&output=embed"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
