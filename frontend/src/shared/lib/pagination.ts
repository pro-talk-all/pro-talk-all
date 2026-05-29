export const getTotalPages = (itemCount: number, itemsPerPage: number) => {
  if (itemsPerPage <= 0) return 0;

  return Math.ceil(itemCount / itemsPerPage);
};

export const paginateItems = <T>(
  items: T[],
  currentPage: number,
  itemsPerPage: number
) => {
  const startIndex = (currentPage - 1) * itemsPerPage;
  return items.slice(startIndex, startIndex + itemsPerPage);
};

export const getPageNumbers = (totalPages: number) => (
  Array.from({ length: totalPages }, (_, index) => index + 1)
);
