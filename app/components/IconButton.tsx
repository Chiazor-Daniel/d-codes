'use client';

import { LucideIcon } from 'lucide-react';

interface IconButtonProps {
  icon: LucideIcon;
  label?: string;
  isActive?: boolean;
  onClick?: () => void;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'accent' | 'ghost';
  className?: string;
}

export default function IconButton({
  icon: Icon,
  label,
  isActive = false,
  onClick,
  showLabel = false,
  size = 'md',
  variant = 'default',
  className = '',
}: IconButtonProps) {
  // Size-specific classes
  const sizeClasses = {
    sm: 'p-1.5',
    md: 'p-2 min-w-[48px]',
    lg: 'p-3',
  };

  const iconSizes = {
    sm: 16,
    md: 20,
    lg: 24,
  };

  // Variant-specific classes
  const variantClasses = {
    default: `text-text-secondary hover:text-text-primary hover:bg-bg-hover ${
      isActive ? 'text-accent-primary bg-bg-hover' : ''
    }`,
    accent: 'bg-accent-primary text-bg-primary hover:bg-accent-secondary',
    ghost: 'text-text-secondary hover:text-accent-primary hover:bg-transparent',
  };

  return (
    <button
      className={`flex flex-col items-center justify-center gap-1 border-none bg-transparent cursor-pointer transition-all duration-150 rounded-xl ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      title={label}
      aria-label={label}
    >
      <Icon size={iconSizes[size]} />
      {showLabel && label && (
        <span className="text-[0.6875rem] font-medium leading-none">{label}</span>
      )}
    </button>
  );
}
