import React from 'react';

const Avatar = ({
  src,
  alt,
  size = 'md',
  initials,
  className = '',
  online = false,
  ...props
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm', 
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl'
  };
  
  const statusSizeClasses = {
    xs: 'w-2 h-2',
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3', 
    lg: 'w-3.5 h-3.5',
    xl: 'w-4 h-4',
    '2xl': 'w-5 h-5'
  };
  
  const baseClasses = `
    relative inline-flex items-center justify-center rounded-full
    bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium
    ${sizeClasses[size]}
    ${className}
  `.trim();
  
  return (
    <div className={baseClasses} {...props}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className="w-full h-full rounded-full object-cover"
        />
      ) : (
        <span className="select-none">
          {initials || '?'}
        </span>
      )}
      
      {online && (
        <span className={`
          absolute bottom-0 right-0 block rounded-full ring-2 ring-white
          ${statusSizeClasses[size]} status-online
        `} />
      )}
    </div>
  );
};

export default Avatar;
