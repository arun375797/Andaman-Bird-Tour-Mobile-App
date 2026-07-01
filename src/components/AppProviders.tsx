import { ReactNode } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { COLORS } from '@/constants/colors';
import { persistor, store } from '@/redux/store';
import { queryClient } from '@/services/api/queryClient';

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate
            loading={
              <View className="flex-1 items-center justify-center bg-brand">
                <ActivityIndicator size="large" color={COLORS.accent.DEFAULT} />
              </View>
            }
            persistor={persistor}
          >
            <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
