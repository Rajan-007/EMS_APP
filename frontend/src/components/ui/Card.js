import React from 'react';

const Card = ({
  children,
  className = '',
  variant = 'default',
  hover = false,
  padding = 'default',
  ...props
}) => {
  const baseClasses = 'card';
  
  const variantClasses = {
    default: '',
    glass: 'card-glass',
    gradient: 'card-gradient'
  };
  
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    default: 'p-6',
    lg: 'p-8'
  };
  
  const hoverClasses = hover ? 'hover-lift hover-glow cursor-pointer' : '';
  
  const classes = `
    ${baseClasses}
    ${variantClasses[variant]}
    ${paddingClasses[padding]}
    ${hoverClasses}
    ${className}
  `.trim();
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
};

export default Card;
