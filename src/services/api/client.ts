import axios, { AxiosError } from 'axios';

import { WEBSITE_URL } from '@/services/api/endpoints';
import type { ApiError } from '@/types/api';

export const apiClient = axios.create({
  baseURL: WEBSITE_URL,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const apiError: ApiError = {
      message:
        error.response?.data?.message ??
        error.message ??
        'Something went wrong. Please try again.',
      statusCode: error.response?.status,
      errors: error.response?.data?.errors,
    };

    return Promise.reject(apiError);
  },
);

export async function get<T>(url: string, params?: Record<string, unknown>) {
  const response = await apiClient.get<T>(url, { params });
  return response.data;
}

export async function post<T>(url: string, body?: unknown) {
  const response = await apiClient.post<T>(url, body);
  return response.data;
}
