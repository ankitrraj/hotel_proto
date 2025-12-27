import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant: 'available' | 'booked' | 'occupied' | 'vacant' | 'payment_pending' | 'confirmed' | 'pending' | 'cancelled';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant, className = '' }) => {
  const variantStyles = {
    available: 'bg-[var(--success)] text-white',
    booked: 'bg-[var(--primary-red)] text-white',
    occupied: 'bg-[var(--primary-red)] text-white',
    vacant: 'bg-[var(--info)] text-white',
    payment_pending: 'bg-[var(--warning)] text-white',
    confirmed: 'bg-[var(--success)] text-white',
    pending: 'bg-[var(--warning)] text-white',
    cancelled: 'bg-[var(--error)] text-white',
  };
  
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
