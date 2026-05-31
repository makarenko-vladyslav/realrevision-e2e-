
"use client";
import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({ children, variant = 'primary', href, onClick, className = '', type = 'button' }: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 font-display font-bold uppercase tracking-wider text-sm transition-all duration-300 overflow-hidden group";
  
  const variants = {
    primary: "bg-accent text-bg-base hover:bg-accent-hover",
    outline: "border-2 border-accent text-accent hover:bg-accent hover:text-bg-base",
    ghost: "text-text-main hover:text-accent"
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {variant !== 'ghost' && (
        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }

  return (
    <motion.button 
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {content}
    </motion.button>
  );
}
