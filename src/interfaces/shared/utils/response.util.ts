/**
 * Standard success response formatter
 */
export const successResponse = <T>(data: T, message = 'Success') => ({
  success: true,
  message,
  data,
});

/**
 * Standard error response formatter
 */
export const errorResponse = (message: string, errors: unknown = null) => {
  const response: {
    success: boolean;
    error: {
      message: string;
      details?: unknown;
    };
  } = {
    success: false,
    error: {
      message,
    },
  };

  if (errors) {
    response.error.details = errors;
  }

  return response;
};

/**
 * Pagination response formatter
 */
export const paginatedResponse = <T>(
  data: T,
  page: number,
  limit: number,
  total: number,
  message = 'Success'
) => ({
  success: true,
  message,
  data,
  pagination: {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  },
});
