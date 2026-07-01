import { useColorScheme as useNativeColorScheme } from 'react-native';

import { useAppSelector } from '@/hooks/useAppSelector';

export function useResolvedColorScheme(): 'light' | 'dark' {
  const preference = useAppSelector((state) => state.app.colorScheme);
  const systemScheme = useNativeColorScheme();

  if (preference === 'system') {
    return systemScheme === 'dark' ? 'dark' : 'light';
  }

  return preference;
}
