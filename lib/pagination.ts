export const PAGE_SIZE = 500;

type PageResult<Row, PageError> = {
  data: Row[] | null;
  error: PageError | null;
};

/**
 * Supabase caps how many rows one request returns (1,000 by default) and drops
 * the rest without an error, so totals and exports must read page by page.
 * The query must have a stable order (for example started_at, then id).
 */
export async function fetchAllRows<Row, PageError>(
  fetchPage: (from: number, to: number) => PromiseLike<PageResult<Row, PageError>>,
  pageSize = PAGE_SIZE
): Promise<{ data: Row[]; error: PageError | null }> {
  const rows: Row[] = [];

  for (;;) {
    const { data, error } = await fetchPage(
      rows.length,
      rows.length + pageSize - 1
    );
    if (error) return { data: [], error };

    const page = data ?? [];
    rows.push(...page);
    if (page.length < pageSize) return { data: rows, error: null };
  }
}
