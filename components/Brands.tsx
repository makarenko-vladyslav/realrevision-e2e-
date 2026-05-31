
"use client";
import { useLocale } from "@/lib/i18n";

export default function Brands() {
  const { t } = useLocale();
  const brands = t("brands.items") as string[];

  return (
    <section className="py-12 bg-bg-surface border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-6 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-text-muted">
          {t("brands.title") as string}
        </p>
      </div>
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4">
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <span 
              key={i} 
              className="text-2xl md:text-3xl font-display font-bold uppercase tracking-widest text-white/20 hover:text-accent transition-colors duration-300 cursor-default"
            >
              {brand}
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-bg-surface to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-bg-surface to-transparent z-10" />
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}} />
    </section>
  );
}
