import React from 'react';

const LoadingSpinner = ({ 
  size = 'md', 
  color = 'primary',
  text,
  fullScreen = false,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8', 
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  };
  
  const colorClasses = {
    primary: 'border-blue-600',
    secondary: 'border-gray-600',
    white: 'border-white'
  };
  
  const spinnerClasses = `
    ${sizeClasses[size]}
    ${colorClasses[color]}
    border-4 border-t-transparent rounded-full animate-spin
    ${className}
  `.trim();
  
  const content = (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <div className={spinnerClasses}></div>
        {size === 'xl' && (
          <div 
            className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-600 rounded-full animate-spin"
            style={{ animationDelay: '0.1s', animationDuration: '1.5s' }}
          ></div>
        )}
      </div>
      {text && (
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900">{text}</h3>
          <p className="text-gray-600">Please wait...</p>
        </div>
      )}
    </div>
  );
  
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-50">
        {content}
      </div>
    );
  }
  
  return content;
};

export default LoadingSpinner;
