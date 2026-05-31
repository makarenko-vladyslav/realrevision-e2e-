
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Services() {
  const { t } = useLocale();
  const items = t("services.items") as Array<{title: string, description: string, price: string, duration: string, image: string}>;

  return (
    <section className="py-24 bg-bg-surface relative" id="services">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t("services.badge") as string}
          title={t("services.title") as string}
          subtitle={t("services.subtitle") as string}
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer"
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-bg-base/50 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="text-3xl font-display font-bold text-white uppercase tracking-wide group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent transition-all">
                    <svg className="w-5 h-5 text-white group-hover:text-bg-base" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
                
                <p className="text-text-muted mb-6 max-w-sm">
                  {item.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm font-bold uppercase tracking-widest">
                  <span className="text-accent">{item.price}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-white/60">{item.duration}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
