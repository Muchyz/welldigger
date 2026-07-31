import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Primeset Drilling & Supplies</title>
        <meta name="description" content="Privacy policy for Primeset Drilling & Supplies. Learn how we collect, use and protect your personal information." />
      </Helmet>
    <div className="section-pad max-w-3xl mx-auto">
      <SectionHeading title="Privacy Policy" center={false} />
      <div className="space-y-4 text-sm text-slate">
        <p>
          Primeset Drilling & Supplies ("we", "us") respects your privacy. This policy explains how we collect, use, and protect personal information submitted through our website forms, including quote requests.
        </p>
        <p>
          We collect information such as your name, phone number, and project details solely to respond to your inquiry or quote request. We do not sell or share your information with third parties except as required to process your request (e.g. form processing services).
        </p>
        <p>
          You may contact us at 0729 840436 at any time to request access to, correction of, or deletion of your personal data.
        </p>
        <p>This policy may be updated periodically. Continued use of our site constitutes acceptance of any changes.</p>
      </div>
    </div>
    </>
  );
}
