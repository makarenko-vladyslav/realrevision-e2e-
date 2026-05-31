
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function WhyUs() {
  const { t } = useLocale();
  const items = t("whyUs.items") as Array<{title: string, description: string}>;

  // Custom SVGs for barbershop advantages
  const icons = [
    // Mastery (Scissors)
    <svg key="1" className="w-10 h-10 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3"/>
      <circle cx="6" cy="18" r="3"/>
      <line x1="20" y1="4" x2="8.12" y2="15.88"/>
      <line x1="14.47" y1="14.48" x2="20" y2="20"/>
      <line x1="8.12" y1="8.12" x2="12" y2="12"/>
    </svg>,
    // Atmosphere (Whiskey glass / vibe)
    <svg key="2" className="w-10 h-10 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16v4a8 8 0 0 1-8 8h0a8 8 0 0 1-8-8V4z"/>
      <line x1="12" y1="16" x2="12" y2="22"/>
      <line x1="8" y1="22" x2="16" y2="22"/>
      <path d="M8 8h8"/>
    </svg>,
    // Cleanliness (Sparkle/Razor)
    <svg key="3" className="w-10 h-10 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
      <line x1="12" y1="22.08" x2="12" y2="12"/>
    </svg>,
    // Punctuality (Clock)
    <svg key="4" className="w-10 h-10 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ];

  return (
    <section className="py-24 bg-bg-surface-light relative">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={t("whyUs.badge") as string}
          title={t("whyUs.title") as string}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-surface p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors group"
            >
              <div className="mb-6 p-4 bg-bg-base inline-block rounded-xl group-hover:scale-110 transition-transform">
                {icons[i]}
              </div>
              <h3 className="text-xl font-display font-bold uppercase tracking-wide mb-3 text-white">
                {item.title}
              </h3>
              <p className="text-text-muted leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
