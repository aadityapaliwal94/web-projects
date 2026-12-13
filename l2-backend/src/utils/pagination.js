const DEFAULT_PAGE_SIZE = 5;
const MAX_PAGE_SIZE = 50;

export function readPage(query) {
  const page = Number.parseInt(query.page, 10);
  const size = Number.parseInt(query.size, 10);

  return {
    page: Number.isFinite(page) && page > 0 ? page : 0,
    size:
      Number.isFinite(size) && size > 0
        ? Math.min(size, MAX_PAGE_SIZE)
        : DEFAULT_PAGE_SIZE,
  };
}
