import { EPS, epHref } from '../lib/data';

// Machine-readable manifest: /episodes.json
export function GET() {
  return new Response(
    JSON.stringify(
      { episodes: EPS.map((e) => ({ n: e.n, axis: e.axis, path: epHref(e) })) },
      null,
      1,
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
}
