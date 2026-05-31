
"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";
import Button from "./Button";

export default function Contact() {
  const { t } = useLocale();
  const contact = t("contact") as any;
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section className="py-24 bg-bg-surface relative" id="contact">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          badge={contact.badge}
          title={contact.title}
        />

        <div className="grid lg:grid-cols-2 gap-12 mt-12">
          {/* Info & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-bg-base p-6 rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <h4 className="text-white font-bold mb-1">Адреса</h4>
                <p className="text-text-muted text-sm">{contact.address}</p>
              </div>
              <div className="bg-bg-base p-6 rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <h4 className="text-white font-bold mb-1">Телефон</h4>
                <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} className="text-text-muted text-sm hover:text-accent transition-colors">{contact.phone}</a>
              </div>
              <div className="bg-bg-base p-6 rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <h4 className="text-white font-bold mb-1">Години роботи</h4>
                <p className="text-text-muted text-sm">{contact.hours}</p>
              </div>
              <div className="bg-bg-base p-6 rounded-xl border border-white/5">
                <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center mb-4 text-accent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <h4 className="text-white font-bold mb-1">Email</h4>
                <a href={`mailto:${contact.email}`} className="text-text-muted text-sm hover:text-accent transition-colors">{contact.email}</a>
              </div>
            </div>
            
            <div className="h-64 rounded-xl overflow-hidden border border-white/10">
              <iframe 
                src="https://www.google.com/maps?q=Львів,вул.Староєврейська,15&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} 
                allowFullScreen 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-bg-base p-8 md:p-10 rounded-2xl border border-white/10 shadow-xl"
          >
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">{contact.form.success}</h3>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-text-muted mb-2">{contact.form.name}</label>
                  <input required type="text" className="w-full bg-bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-text-muted mb-2">{contact.form.phone}</label>
                  <input required type="tel" className="w-full bg-bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-text-muted mb-2">{contact.form.service}</label>
                  <select required className="w-full bg-bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors appearance-none">
                    <option value="">-- Оберіть --</option>
                    <option value="haircut">Стрижка</option>
                    <option value="beard">Борода</option>
                    <option value="shave">Гоління</option>
                    <option value="combo">Комплекс</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wider uppercase text-text-muted mb-2">{contact.form.date}</label>
                  <input required type="date" className="w-full bg-bg-surface border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent transition-colors" />
                </div>
                <Button type="submit" className="w-full mt-4" disabled={status === 'loading'}>
                  {status === 'loading' ? '...' : contact.form.submit}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
