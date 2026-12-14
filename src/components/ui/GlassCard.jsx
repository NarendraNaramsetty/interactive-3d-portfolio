import React from 'react';

export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  ...props
}) => {
  const baseStyles = 'glass-card';
  const hoverStyles = hoverEffect ? 'transition-all duration-300 hover:-translate-y-1' : '';

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
