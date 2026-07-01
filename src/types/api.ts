export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string[]>;
}

export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';

export interface NetworkState {
  isConnected: boolean;
  isInternetReachable: boolean | null;
}
