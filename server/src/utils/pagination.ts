export interface PaginationOptions {
  page: number;
  limit: number;
  skip: number;
}

export function getPagination(
  query: Record<string, any>,
  maxLimit = 50
): PaginationOptions {
  const page = Math.max(1, parseInt(query.page as string) || 1);
  const limit = Math.min(maxLimit, Math.max(1, parseInt(query.limit as string) || 20));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

export function buildPaginationMeta(
  total: number,
  page: number,
  limit: number
) {
  return {
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    hasNextPage: page < Math.ceil(total / limit),
    hasPrevPage: page > 1,
  };
}
