import type { ReactNode } from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '@/utils';

interface HomeSectionProps extends ViewProps {
  muted?: boolean;
  children: ReactNode;
}

export function HomeSection({ muted, children, className, ...props }: HomeSectionProps) {
  return (
    <View
      className={cn('px-5 py-9', muted ? 'bg-surface-muted' : 'bg-surface', className)}
      {...props}
    >
      {children}
    </View>
  );
}
