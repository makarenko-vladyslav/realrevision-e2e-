"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Testimonials() {
  const { t } = useLocale();
  const items = t("testimonials.items") as Array<{name: string, text: string, rating: number}>;
  const displayItems = items.slice(0, 3);

  return (
    <section className="py-24 bg-bg-base relative overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t("testimonials.badge") as string}
          title={t("testimonials.title") as string}
        />

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {displayItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-surface p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors flex flex-col"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className={`w-5 h-5 ${j < item.rating ? 'text-accent' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg text-white italic mb-8 flex-grow">"{item.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={`https://picsum.photos/seed/${item.name}/100/100`} 
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-accent"
                />
                <span className="font-bold text-text-muted uppercase tracking-wider text-sm">{item.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
