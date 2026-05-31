
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";
import { useState, useRef } from "react";

export default function BeforeAfter() {
  const { t } = useLocale();
  const items = t("beforeAfter.items") as Array<{before: string, after: string, label: string}>;
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (event: React.MouseEvent | React.TouchEvent) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const clientX = 'touches' in event ? event.touches[0].clientX : event.clientX;
    const position = ((clientX - left) / width) * 100;
    setSliderPosition(Math.min(Math.max(position, 0), 100));
  };

  return (
    <section className="py-24 bg-bg-surface-light relative">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading 
          badge={t("beforeAfter.badge") as string}
          title={t("beforeAfter.title") as string}
        />

        <div className="mt-12 space-y-16">
          {items.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-center text-xl font-display font-bold text-white uppercase tracking-widest mb-6">
                {item.label}
              </h3>
              
              <div 
                ref={containerRef}
                className="relative w-full aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden cursor-ew-resize select-none"
                onMouseMove={handleMove}
                onTouchMove={handleMove}
              >
                {/* After Image (Base) */}
                <img src={item.after} alt="After" className="absolute inset-0 w-full h-full object-cover" draggable="false" />
                
                {/* Before Image (Clipped) */}
                <div 
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                >
                  <img src={item.before} alt="Before" className="absolute inset-0 w-full h-full object-cover" draggable="false" />
                </div>

                {/* Slider Handle */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-accent cursor-ew-resize"
                  style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-bg-base border-2 border-accent rounded-full flex items-center justify-center shadow-lg">
                    <svg className="w-4 h-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </div>
                </div>

                {/* Labels */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-3 py-1 rounded text-xs font-bold uppercase tracking-widest text-white">Before</div>
                <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur px-3 py-1 rounded text-xs font-bold uppercase tracking-widest text-bg-base">After</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
