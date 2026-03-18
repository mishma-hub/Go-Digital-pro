import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export const Button = ({ children, variant = 'primary', onClick, className = '', type = 'button' }: ButtonProps) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-secondary';
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      type={type}
      onClick={onClick}
      className={`${baseClass} ${className}`}
    >
      {children}
    </motion.button>
  );
};

export const Section = ({ children, className = '', id = '' }: { children: ReactNode; className?: string; id?: string }) => (
  <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto ${className}`}>
    {children}
  </section>
);

export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`glass-card p-8 ${className}`}>
    {children}
  </div>
);

export const Badge = ({ children }: { children: ReactNode }) => (
  <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest bg-brand-purple/20 text-brand-accent border border-brand-purple/30 rounded-full mb-4 inline-block">
    {children}
  </span>
);
