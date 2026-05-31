
"use client";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

export default function VideoSection() {
  const { t } = useLocale();
  const posterUrl = t("video.posterUrl") as string;

  return (
    <section className="py-24 bg-bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
            {t("video.badge") as string}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-wide">
            {t("video.title") as string}
          </h2>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video rounded-2xl overflow-hidden group cursor-pointer shadow-2xl shadow-black/50"
        >
          <img 
            src={posterUrl} 
            alt="Video thumbnail" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
          
          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 bg-accent/90 backdrop-blur-sm rounded-full flex items-center justify-center pl-2 group-hover:scale-110 group-hover:bg-accent transition-all animate-pulse-glow">
              <svg className="w-10 h-10 text-bg-base" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
