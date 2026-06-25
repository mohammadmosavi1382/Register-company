import React from 'react';

interface IButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'warning';
  size?: 'sm' | 'md' | 'lg';
}

const Button: React.FC<IButtonProps> = ({ 
  children, 
  className = '', 
  onClick, 
  variant = 'primary', 
  size = 'md' 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-indigo-500/30',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
    danger: 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-red-500/30',
    warning: 'bg-gradient-to-r from-amber-500 to-yellow-600 text-white hover:shadow-amber-500/30'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  return (
    <button
      onClick={onClick}
      className={`
        ${variants[variant]} ${sizes[size]} 
        rounded-xl font-semibold shadow-md 
        hover:scale-[1.02] active:scale-[0.98] 
        transition-all duration-200 
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
