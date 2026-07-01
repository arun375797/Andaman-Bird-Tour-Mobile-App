import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import type { ColorScheme } from '@/constants/colors';
import type { LoadingState, NetworkState } from '@/types/api';

interface AppState {
  colorScheme: ColorScheme;
  network: NetworkState;
  bootstrapStatus: LoadingState;
  bootstrapError: string | null;
}

const initialState: AppState = {
  colorScheme: 'system',
  network: {
    isConnected: true,
    isInternetReachable: true,
  },
  bootstrapStatus: 'idle',
  bootstrapError: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setColorScheme(state, action: PayloadAction<ColorScheme>) {
      state.colorScheme = action.payload;
    },
    setNetworkState(state, action: PayloadAction<NetworkState>) {
      state.network = action.payload;
    },
    setBootstrapStatus(state, action: PayloadAction<LoadingState>) {
      state.bootstrapStatus = action.payload;
    },
    setBootstrapError(state, action: PayloadAction<string | null>) {
      state.bootstrapError = action.payload;
    },
  },
});

export const { setColorScheme, setNetworkState, setBootstrapStatus, setBootstrapError } =
  appSlice.actions;

export default appSlice.reducer;
