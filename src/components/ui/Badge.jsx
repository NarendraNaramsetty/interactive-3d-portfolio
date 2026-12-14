import React from 'react';

export const Badge = ({
  children,
  className = '',
  variant = 'default', // 'default' | 'orange' | 'success' | 'indigo' | 'purple'
  ...props
}) => {
  const variants = {
    default: 'bg-accent-soft text-accent border border-accent/20',
    orange: 'bg-accent-soft text-accent border border-accent/20',
    indigo: 'bg-blue-50 text-blue-600 border border-blue-200',
    purple: 'bg-purple-50 text-purple-600 border border-purple-200',
    success: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase ${variants[variant]} ${className}`}
      {...props}
    >
      {children}</span>
  );
};

