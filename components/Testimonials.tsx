
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";
import { useState, useEffect } from "react";

export default function Testimonials() {
  const { t } = useLocale();
  const items = t("testimonials.items") as Array<{name: string, text: string, rating: number}>;
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [items.length]);

  return (
    <section className="py-24 bg-bg-base relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionHeading 
          badge={t("testimonials.badge") as string}
          title={t("testimonials.title") as string}
        />

        <div className="relative h-[250px] md:h-[200px] mt-12">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              animate={{ 
                opacity: i === currentIndex ? 1 : 0,
                x: i === currentIndex ? 0 : (i < currentIndex ? -50 : 50),
                pointerEvents: i === currentIndex ? 'auto' : 'none'
              }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className={`w-5 h-5 ${j < item.rating ? 'text-accent' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xl md:text-2xl text-white italic mb-8 font-display">"{item.text}"</p>
              <div className="flex items-center gap-4">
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
        
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/50'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
