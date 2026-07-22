import SectionHeading from "../components/ui/SectionHeading.jsx";
import { Helmet } from "react-helmet-async";

export default function Privacy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Professional Well Diggers and Water Works Company</title>
        <meta name="description" content="Privacy policy for Professional Well Diggers and Water Works Company. Learn how we collect, use and protect your personal information." />
      </Helmet>
    <div className="section-pad max-w-3xl mx-auto">
      <SectionHeading title="Privacy Policy" center={false} />
      <div className="space-y-4 text-sm text-slate">
        <p>
          Professional Well Diggers and Water Works Company ("we", "us") respects your privacy. This policy explains how we collect, use, and protect personal information submitted through our website forms, including quote requests.
        </p>
        <p>
          We collect information such as your name, phone number, and project details solely to respond to your inquiry or quote request. We do not sell or share your information with third parties except as required to process your request (e.g. form processing services).
        </p>
        <p>
          You may contact us at 0742 504875 or 0713 813473 at any time to request access to, correction of, or deletion of your personal data.
        </p>
        <p>This policy may be updated periodically. Continued use of our site constitutes acceptance of any changes.</p>
      </div>
    </div>
    </>
  );
}
