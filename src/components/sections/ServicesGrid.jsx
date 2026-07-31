import { motion } from "framer-motion";
import { services } from "../../data/services.js";
import Card from "../ui/Card.jsx";

export default function ServicesGrid({ preview = false }) {
  const list = preview ? services.slice(0, 3) : services;

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {list.map((s, i) => (
        <motion.div
          key={s.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.08 }}
        >
          <Card>
            <img src={s.photo} alt={s.name} className="h-64 w-full object-cover object-top" />
            <div className="p-5">
              <h3 className="text-lg font-bold text-navy mb-2">{s.name}</h3>
              <p className="text-sm text-slate mb-3">{s.description}</p>
              <div className="flex items-baseline gap-2 flex-wrap">
                {s.price ? (
                  <>
                    <span className="text-lg font-extrabold text-brandblue">{s.price}</span>
                    {s.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">{s.originalPrice}</span>
                    )}
                  </>
                ) : (
                  <span className="text-sm font-semibold text-brandblue">Contact us for a quote</span>
                )}
              </div>
              {s.priceNote && (
                <p className="text-xs text-gray-500 mt-1">{s.priceNote}</p>
              )}
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
