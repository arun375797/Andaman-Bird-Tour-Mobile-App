import { router } from 'expo-router';
import { useEffect } from 'react';

import { AnimatedSplash } from '@/components/ui/AnimatedSplash';
import { ROUTES } from '@/navigation/routes';
import { useAppSelector } from '@/hooks/useAppSelector';
import { bootstrapApp } from '@/services/app/bootstrap';

export default function SplashRoute() {
  const bootstrapStatus = useAppSelector((state) => state.app.bootstrapStatus);

  useEffect(() => {
    if (bootstrapStatus === 'idle') {
      void bootstrapApp();
    }
  }, [bootstrapStatus]);

  useEffect(() => {
    if (bootstrapStatus === 'succeeded') {
      router.replace(ROUTES.home);
    }
  }, [bootstrapStatus]);

  return <AnimatedSplash message="Loading Andaman Bird Tour..." />;
}
