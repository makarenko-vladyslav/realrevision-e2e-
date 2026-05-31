
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const { t } = useLocale();
  const items = t("process.items") as Array<{title: string, description: string}>;

  return (
    <section className="py-24 bg-bg-base relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading 
          badge={t("process.badge") as string}
          title={t("process.title") as string}
        />

        <div className="relative mt-16">
          {/* Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />

          <div className="space-y-12">
            {items.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-14 h-14 bg-bg-surface border-2 border-accent rounded-full flex items-center justify-center z-10 md:-translate-x-1/2 md:-translate-y-1/2 shadow-[0_0_15px_rgba(217,119,6,0.3)]">
                  <span className="font-display font-bold text-xl text-accent">0{i + 1}</span>
                </div>

                {/* Content Card */}
                <div className="ml-20 md:ml-0 md:w-1/2 p-6 md:p-8 bg-bg-surface rounded-2xl border border-white/5 hover:border-accent/20 transition-colors">
                  <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wide mb-3">
                    {item.title}
                  </h3>
                  <p className="text-text-muted">
                    {item.description}
                  </p>
                </div>
                
                {/* Empty space for alternating layout */}
                <div className="hidden md:block md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
