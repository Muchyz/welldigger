import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions | Primeset Drilling & Supplies</title>
        <meta name="description" content="Terms and conditions for using our website and hiring our well digging and water works services." />
      </Helmet>
    <div className="section-pad max-w-3xl mx-auto">
      <SectionHeading title="Terms & Conditions" center={false} />
      <div className="space-y-4 text-sm text-slate">
        <p>
          By using this website or engaging Primeset Drilling & Supplies's services, you agree to the following terms. All quotes provided via this website are estimates and subject to confirmation following a site assessment.
        </p>
        <p>
          Clients are responsible for providing accurate site and land information to ensure safe and effective hydrogeological surveys, borehole drilling, equipping, and related water and energy works.
        </p>
        <p>
          We reserve the right to decline any job request that does not meet our safety standards. Pricing, availability, and scheduling are confirmed only upon formal booking.
        </p>
        <p>For full contractual terms specific to your project, please contact us directly.</p>
      </div>
    </div>
    </>
  );
}
