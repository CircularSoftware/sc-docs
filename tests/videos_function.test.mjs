// Offline tests of the function that serves the videos in parts. Run:  node --test tests/videos_function.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';

import { onRequest, parseRange } from '../functions/assets/videos/[name].js';

const FILE = new TextEncoder().encode('0123456789');
const URL_ = 'https://ayuda.example.com/assets/videos/a.0123456789ab.mp4';
const env = {
  ASSETS: {
    fetch: async (request) => {
      if (request.url !== URL_) return new Response('no', { status: 404 });
      if (request.headers.get('If-None-Match')) return new Response(null, { status: 304 });
      return new Response(FILE, { headers: { 'Content-Type': 'video/mp4', ETag: '"x"' } });
    },
  },
};
const ask = (headers = {}, url = URL_) => onRequest({ request: new Request(url, { headers }), env });

test('parseRange', () => {
  assert.deepEqual(parseRange('bytes=0-1', 10), { start: 0, end: 1 });
  assert.deepEqual(parseRange('bytes=4-', 10), { start: 4, end: 9 });
  assert.deepEqual(parseRange('bytes=8-99', 10), { start: 8, end: 9 });
  assert.deepEqual(parseRange('bytes=-3', 10), { start: 7, end: 9 });
  assert.deepEqual(parseRange('bytes=-99', 10), { start: 0, end: 9 });
  for (const header of ['bytes=10-', 'bytes=-0']) assert.equal(parseRange(header, 10), 'outside', header);
  for (const header of [null, 'bytes=-', 'bytes=5-2', 'bytes=0-1,4-5', 'items=0-1']) assert.equal(parseRange(header, 10), null, header);
});

test('the two bytes Safari asks for first', async () => {
  const answer = await ask({ Range: 'bytes=0-1', 'If-None-Match': '"x"' });
  assert.equal(answer.status, 206);
  assert.equal(answer.headers.get('Content-Range'), 'bytes 0-1/10');
  assert.equal(answer.headers.get('Content-Type'), 'video/mp4');
  assert.match(answer.headers.get('Cache-Control'), /immutable/);
  assert.equal(await answer.text(), '01');
});

test('the rest', async () => {
  const past = await ask({ Range: 'bytes=10-' });
  assert.equal(past.status, 416);
  assert.equal(past.headers.get('Content-Range'), 'bytes */10');
  assert.equal(past.headers.get('Cache-Control'), null);

  const several = await ask({ Range: 'bytes=0-1,4-5' });
  assert.equal(several.status, 200);
  assert.equal(await several.text(), '0123456789');

  const whole = await ask();
  assert.equal(whole.status, 200);
  assert.equal(whole.headers.get('Accept-Ranges'), 'bytes');

  assert.equal((await ask({ 'If-None-Match': '"x"' })).status, 304);
  assert.equal((await ask({ Range: 'bytes=0-1' }, `${URL_}x`)).status, 404);
});
