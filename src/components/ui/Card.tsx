import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ children, className = '', hover = false }) => {
  const hoverStyles = hover ? 'hover:shadow-xl hover:-translate-y-1 cursor-pointer' : '';
  
  return (
    <div
      className={`bg-[var(--light-beige)] rounded-xl p-6 shadow-md border border-[var(--border)] transition-all duration-300 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
};
