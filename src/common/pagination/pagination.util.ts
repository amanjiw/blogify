import { PaginatedResponse, PaginationMeta } from "./pagination.interface.js";

export const calculatePagination = (
  page: number,
  limit: number,
): { skip: number; take: number } => {
  const skip = (page - 1) * limit;
  const take = limit;

  return { skip, take };
};

export const buildPaginationMeta = (
  totalItems: number,
  page: number,
  limit: number,
  itemCount: number,
): PaginationMeta => {
  const totalPages = Math.ceil(totalItems / limit);
  const hasNextPage = page < totalPages;
  const hasPreviousPage = page > 1;

  return {
    currentPage: page,
    hasNextPage,
    hasPreviousPage,
    itemCount,
    itemsPerPage: limit,
    totalItems,
    totalPages,
  };
};

export const paginate = <T>(
  page: number,
  limit: number,
  items: any[],
  totalItems: number,
): PaginatedResponse<T> => {
  const itemCount = items.length;

  const meta = buildPaginationMeta(totalItems, page, limit, itemCount);

  return { items: items, meta };
};
