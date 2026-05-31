
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import Button from "./Button";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, locale, setLocale } = useLocale();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#services", label: t("nav.services") },
    { href: "#pricing", label: t("nav.pricing") },
    { href: "#team", label: t("nav.team") },
    { href: "#gallery", label: t("nav.gallery") },
    { href: "#contact", label: t("nav.contact") },
  ];

  const Logo = () => (
    <a href="#" className="flex items-center gap-3 group">
      <div className="w-10 h-10 bg-accent rounded flex items-center justify-center group-hover:scale-105 transition-transform">
        <svg className="w-6 h-6 text-bg-base" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M8 22 L24 10 M10 24 L26 12" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      </div>
      <span className="font-display font-bold text-2xl tracking-widest uppercase">Орест</span>
    </a>
  );

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-bg-surface/95 backdrop-blur-md py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.href} 
                href={link.href}
                className="text-sm font-bold tracking-wider uppercase text-text-muted hover:text-accent transition-colors"
              >
                {link.label as string}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-6">
            <div className="flex gap-2 text-sm font-bold">
              <button 
                onClick={() => setLocale('uk')} 
                className={`${locale === 'uk' ? 'text-accent' : 'text-text-muted hover:text-white'} transition-colors`}
              >
                UK
              </button>
              <span className="text-white/20">|</span>
              <button 
                onClick={() => setLocale('en')} 
                className={`${locale === 'en' ? 'text-accent' : 'text-text-muted hover:text-white'} transition-colors`}
              >
                EN
              </button>
            </div>
            <Button href="#contact">{t("nav.book") as string}</Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden text-text-main p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg-base/98 backdrop-blur-xl pt-24 px-6 lg:hidden flex flex-col"
          >
            <nav className="flex flex-col gap-6 text-center mt-10">
              {navLinks.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold uppercase tracking-widest hover:text-accent transition-colors"
                >
                  {link.label as string}
                </a>
              ))}
            </nav>
            <div className="mt-auto mb-10 flex flex-col items-center gap-8">
              <div className="flex gap-6 text-lg font-bold">
                <button onClick={() => { setLocale('uk'); setMobileMenuOpen(false); }} className={locale === 'uk' ? 'text-accent' : 'text-text-muted'}>UK</button>
                <button onClick={() => { setLocale('en'); setMobileMenuOpen(false); }} className={locale === 'en' ? 'text-accent' : 'text-text-muted'}>EN</button>
              </div>
              <Button href="#contact" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                {t("nav.book") as string}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
