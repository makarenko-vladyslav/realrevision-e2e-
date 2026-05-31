
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Pricing() {
  const { t } = useLocale();
  const categories = t("pricing.categories") as Array<{name: string, items: Array<{name: string, price: string}>}>;

  return (
    <section className="py-24 bg-bg-base relative" id="pricing">
      {/* Decorative center line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/5 to-transparent hidden lg:block -translate-x-1/2" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionHeading 
          badge={t("pricing.badge") as string}
          title={t("pricing.title") as string}
          subtitle={t("pricing.subtitle") as string}
        />

        <div className="space-y-16">
          {categories.map((category, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-display font-bold text-accent uppercase tracking-widest mb-8 text-center">
                {category.name}
              </h3>
              
              <div className="space-y-4">
                {category.items.map((item, j) => (
                  <div key={j} className="flex items-baseline group">
                    <span className="text-lg md:text-xl font-medium text-text-main group-hover:text-accent transition-colors">
                      {item.name}
                    </span>
                    <div className="flex-grow border-b border-dotted border-white/20 mx-4 relative top-[-6px] group-hover:border-accent/50 transition-colors" />
                    <span className="text-lg md:text-xl font-display font-bold text-white whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
