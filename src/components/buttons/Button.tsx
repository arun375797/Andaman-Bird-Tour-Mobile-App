import { Pressable, PressableProps, Text } from 'react-native';

import { cn } from '@/utils';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'outlineLight';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends PressableProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  textClassName?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-brand shadow-soft active:bg-brand-light',
  secondary: 'bg-accent shadow-soft active:bg-accent-bright',
  ghost: 'bg-transparent active:bg-surface-muted',
  outline: 'border border-brand/15 bg-white active:bg-surface-muted',
  outlineLight: 'border border-white/35 bg-white/10 active:bg-white/20',
};

const textVariantStyles: Record<ButtonVariant, string> = {
  primary: 'text-white',
  secondary: 'text-brand-dark',
  ghost: 'text-brand',
  outline: 'text-brand',
  outlineLight: 'text-white',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2.5',
  md: 'px-6 py-3.5',
  lg: 'px-8 py-4',
};

const textSizeStyles: Record<ButtonSize, string> = {
  sm: 'text-sm',
  md: 'text-[15px]',
  lg: 'text-base',
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  className,
  textClassName,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      className={cn(
        'items-center justify-center rounded-full',
        variantStyles[variant],
        sizeStyles[size],
        disabled && 'opacity-50',
        className,
      )}
      {...props}
    >
      <Text
        className={cn(
          'font-display font-semibold tracking-tight',
          textVariantStyles[variant],
          textSizeStyles[size],
          textClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
