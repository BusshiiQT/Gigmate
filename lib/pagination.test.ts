import assert from "node:assert/strict";
import test from "node:test";

// Node executes this TypeScript file directly and requires the runtime extension.
// @ts-expect-error TypeScript does not allow .ts extensions without allowImportingTsExtensions.
import { fetchAllRows } from "./pagination.ts";

function pagedSource(total: number) {
  const rows = Array.from({ length: total }, (_, index) => index);
  const requests: [number, number][] = [];
  return {
    rows,
    requests,
    fetchPage: async (from: number, to: number) => {
      requests.push([from, to]);
      return { data: rows.slice(from, to + 1), error: null };
    },
  };
}

test("reads every row across several pages", async () => {
  const source = pagedSource(25);
  const result = await fetchAllRows(source.fetchPage, 10);

  assert.deepEqual(result.data, source.rows);
  assert.deepEqual(source.requests, [[0, 9], [10, 19], [20, 29]]);
});

test("stops after an empty page when the total is an exact multiple", async () => {
  const source = pagedSource(20);
  const result = await fetchAllRows(source.fetchPage, 10);

  assert.equal(result.data.length, 20);
  assert.equal(source.requests.length, 3);
});

test("returns the error instead of partial rows", async () => {
  let calls = 0;
  const result = await fetchAllRows<number, string>(async () => {
    calls += 1;
    return calls === 1
      ? { data: [1, 2], error: null }
      : { data: null, error: "connection lost" };
  }, 2);

  assert.deepEqual(result, { data: [], error: "connection lost" });
});
