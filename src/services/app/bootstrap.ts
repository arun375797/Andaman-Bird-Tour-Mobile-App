import { setBootstrapError, setBootstrapStatus } from '@/redux/slices/appSlice';
import { store } from '@/redux/store';
import { delay } from '@/utils';

export async function bootstrapApp(): Promise<void> {
  store.dispatch(setBootstrapStatus('loading'));
  store.dispatch(setBootstrapError(null));

  try {
    await delay(900);
    store.dispatch(setBootstrapStatus('succeeded'));
  } catch (error) {
    store.dispatch(setBootstrapStatus('failed'));
    store.dispatch(
      setBootstrapError(error instanceof Error ? error.message : 'Failed to initialize app'),
    );
  }
}
