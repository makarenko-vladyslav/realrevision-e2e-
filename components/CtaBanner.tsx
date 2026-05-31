
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import Button from "./Button";

export default function CtaBanner() {
  const { t } = useLocale();

  return (
    <section className="py-12 bg-bg-base px-6">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto bg-gradient-to-br from-bg-surface to-bg-surface-light border border-white/10 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden shadow-2xl"
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-wide mb-6">
            {t("cta.title") as string}
          </h2>
          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-10">
            {t("cta.subtitle") as string}
          </p>
          <Button href="#contact" className="shadow-[0_0_20px_rgba(217,119,6,0.4)] hover:shadow-[0_0_30px_rgba(217,119,6,0.6)]">
            {t("cta.button") as string}
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
