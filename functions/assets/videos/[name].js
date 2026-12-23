// Cloudflare Pages answers a Range request with the whole file and a 200. Safari asks for the first two
// bytes before it plays a video and gives up without a 206, and no browser can seek past what it already
// downloaded. So the videos, and only they, go through this function. It is deployed with the site: `wrangler
// pages deploy` picks up functions/ from the folder it runs in.

// The file's name carries its hash (scripts/sync_notion.py), and _headers does not reach a function's answer.
const CACHE_CONTROL = 'public, max-age=31536000, immutable';

// The bytes asked for as { start, end } (inclusive), 'outside' when the file has none of them, or null for
// a header to ignore: malformed, or several ranges, which HTTP lets a server answer with the whole file.
export const parseRange = (header, size) => {
  const match = /^bytes=(\d*)-(\d*)$/.exec((header || '').trim());
  if (!match || (!match[1] && !match[2])) return null;
  const [first, last] = [match[1], match[2]].map((n) => (n === '' ? null : Number(n)));
  if (first !== null && last !== null && last < first) return null;
  const start = first === null ? Math.max(size - last, 0) : first;  // "-500": the last 500 bytes
  const end = first === null || last === null ? size - 1 : Math.min(last, size - 1);
  return start > end ? 'outside' : { start, end };
};

export const onRequest = async ({ request, env }) => {
  const range = request.method === 'GET' ? request.headers.get('Range') : null;
  // The whole file is asked for without the reader's own conditions, which would answer a 304 with no body.
  const asset = await env.ASSETS.fetch(range ? new Request(request.url) : request);
  if (asset.status !== 200) return asset;

  const headers = new Headers(asset.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Cache-Control', CACHE_CONTROL);
  if (!range) return new Response(asset.body, { status: 200, headers });

  const file = await asset.arrayBuffer();
  const bytes = parseRange(range, file.byteLength);
  if (!bytes) return new Response(file, { status: 200, headers });
  headers.delete('Content-Length');
  if (bytes === 'outside') {
    headers.delete('Cache-Control');
    headers.set('Content-Range', `bytes */${file.byteLength}`);
    return new Response(null, { status: 416, headers });
  }
  headers.set('Content-Range', `bytes ${bytes.start}-${bytes.end}/${file.byteLength}`);
  return new Response(new Uint8Array(file, bytes.start, bytes.end - bytes.start + 1), { status: 206, headers });
};
