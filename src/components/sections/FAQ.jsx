import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Droplet, Wallet, Handshake } from "lucide-react";

const faqGroups = [
  {
    category: "Our Services",
    icon: Droplet,
    items: [
      {
        q: "What areas do you serve?",
        a: "We are based in Kakamega and serve surrounding counties including Bungoma, Vihiga, and Siaya. We can also mobilize for projects further out — just ask.",
      },
      {
        q: "How deep do you dig?",
        a: "Well depth depends on your land's water table and soil/rock conditions. We assess your site first and recommend the right depth for reliable year-round water.",
      },
      {
        q: "Do you also deepen existing wells?",
        a: "Yes. If your well has run dry or lost pressure, we offer well deepening to restore water access without starting from scratch.",
      },
    ],
  },
  {
    category: "Pricing & Payment",
    icon: Wallet,
    items: [
      {
        q: "How much does well digging cost?",
        a: "Cost depends on depth, soil type, and whether stone blasting is needed. Contact us for a free site assessment and quote.",
      },
      {
        q: "Do I need to pay upfront?",
        a: "We'll discuss payment terms during your quote — typically a deposit to begin work, with the balance due on completion.",
      },
    ],
  },
  {
    category: "Working With Us",
    icon: Handshake,
    items: [
      {
        q: "How long does a project take?",
        a: "Simple well digging can take a few days; projects involving stone blasting, tower construction, or piping may take longer. We'll give you a timeline after assessing your site.",
      },
      {
        q: "How do I get started?",
        a: "Call or WhatsApp us on 0742 504875 or 0713 813473, or fill out the contact form and we'll schedule a site visit.",
      },
    ],
  },
];

export default function FAQ() {
  const [openKey, setOpenKey] = useState(null);

  return (
    <div className="max-w-3xl mx-auto px-4 flex flex-col gap-10">
      {faqGroups.map((group) => {
        const GroupIcon = group.icon;
        return (
          <div key={group.category}>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-brandblue/10">
                <GroupIcon size={16} className="text-brandblue" />
              </div>
              <h3 className="font-bold text-navy text-sm uppercase tracking-wide">
                {group.category}
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {group.items.map((f, i) => {
                const key = `${group.category}-${i}`;
                const isOpen = openKey === key;
                return (
                  <div
                    key={key}
                    className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                  >
                    <button
                      className="flex w-full justify-between items-center gap-4 text-left font-semibold text-navy px-5 py-4"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      aria-expanded={isOpen}
                    >
                      <span>{f.q}</span>
                      <span
                        className={`flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full transition-all ${
                          isOpen ? "bg-brandblue rotate-45" : "bg-gray-100"
                        }`}
                      >
                        <Plus size={16} className={isOpen ? "text-white" : "text-navy"} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-slate leading-relaxed">{f.a}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
