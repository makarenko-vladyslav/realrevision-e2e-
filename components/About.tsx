
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function About() {
  const { t } = useLocale();
  const features = t("about.features") as string[];

  return (
    <section className="py-24 bg-bg-base relative overflow-hidden" id="about">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-bg-surface clip-diagonal opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
              <img 
                src="https://picsum.photos/seed/barber-about/800/1000" 
                alt="Barbershop interior" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-lg max-w-xs animate-float hidden md:block">
              <div className="text-4xl font-display font-bold text-accent mb-2">1920</div>
              <p className="text-sm text-text-muted">Натхненні епохою класичних барбершопів, де кожен візит був подією.</p>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              badge={t("about.badge") as string}
              title={t("about.title") as string}
              subtitle={t("about.subtitle") as string}
              centered={false}
            />
            
            <ul className="space-y-6 mt-8">
              {features.map((feature, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-3 h-3 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span className="text-lg text-text-main">{feature}</span>
                </motion.li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
