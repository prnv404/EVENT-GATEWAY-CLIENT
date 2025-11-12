// Export all types from a central location
export * from './graphql';
export * from './dashboard';

// Add other common types here
export interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  limit?: number;
  offset?: number;
  page?: number;
}
