// src/app/models/api-response.ts
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  currentPage?: number;
  totalItems?: number;
  totalPages?: number;
  pageSize?: number;
  hasNext?: boolean;
  hasPrevious?: boolean;
}