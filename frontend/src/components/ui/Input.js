import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';

const Input = React.forwardRef(({
  className = '',
  type = 'text',
  label,
  error,
  success,
  hint,
  required = false,
  disabled = false,
  placeholder,
  icon,
  iconPosition = 'left',
  showPasswordToggle = false,
  onFocus,
  onBlur,
  ...props
}, ref) => {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const handleFocus = (e) => {
    setFocused(true);
    onFocus?.(e);
  };
  
  const handleBlur = (e) => {
    setFocused(false);
    onBlur?.(e);
  };
  
  const inputType = type === 'password' && showPassword ? 'text' : type;
  
  const inputClasses = `
    input
    ${error ? 'input-error' : success ? 'input-success' : ''}
    ${icon && iconPosition === 'left' ? 'pl-12' : ''}
    ${icon && iconPosition === 'right' ? 'pr-12' : ''}
    ${(type === 'password' && showPasswordToggle) ? 'pr-12' : ''}
    ${className}
  `.trim();
  
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-semibold text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {/* Left Icon */}
        {icon && iconPosition === 'left' && (
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <div className={`h-5 w-5 transition-colors ${
              error 
                ? 'text-red-500' 
                : success 
                ? 'text-green-500'
                : focused 
                ? 'text-blue-500' 
                : 'text-gray-400'
            }`}>
              {icon}
            </div>
          </div>
        )}
        
        {/* Input */}
        <input
          ref={ref}
          type={inputType}
          className={inputClasses}
          placeholder={placeholder}
          disabled={disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        
        {/* Right Icon or Password Toggle */}
        {((icon && iconPosition === 'right') || (type === 'password' && showPasswordToggle)) && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
            {type === 'password' && showPasswordToggle ? (
              <button
                type="button"
                className="text-gray-400 hover:text-gray-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            ) : (
              <div className={`h-5 w-5 transition-colors ${
                error 
                  ? 'text-red-500' 
                  : success 
                  ? 'text-green-500'
                  : focused 
                  ? 'text-blue-500' 
                  : 'text-gray-400'
              }`}>
                {icon}
              </div>
            )}
          </div>
        )}
        
        {/* Success/Error Icon */}
        {(error || success) && !icon && (
          <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
            {error ? (
              <AlertCircle className="h-5 w-5 text-red-500" />
            ) : (
              <CheckCircle className="h-5 w-5 text-green-500" />
            )}
          </div>
        )}
      </div>
      
      {/* Error Message */}
      {error && (
        <div className="flex items-center mt-2 text-red-600 animate-slide-up">
          <AlertCircle className="h-4 w-4 mr-2" />
          <span className="text-sm">{error}</span>
        </div>
      )}
      
      {/* Success Message */}
      {success && (
        <div className="flex items-center mt-2 text-green-600 animate-slide-up">
          <CheckCircle className="h-4 w-4 mr-2" />
          <span className="text-sm">{success}</span>
        </div>
      )}
      
      {/* Hint */}
      {hint && !error && !success && (
        <p className="text-sm text-gray-500">{hint}</p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
