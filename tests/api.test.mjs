// How the API client names what went wrong. fetch is replaced, so nothing is sent.
import assert from 'node:assert/strict';
import test from 'node:test';
import { lookupDomain } from '../src/io/api.js';

const request = { engine: 'b2b', domain: 'a.com', persona: 'general_b2b' };

/** An answer whose body never finishes, as a slow site would send it. */
function stalledAnswer(signal) {
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode('{"result":'));
      signal.addEventListener('abort', () => controller.error(signal.reason));
    },
  });
  return new Response(body, { status: 200 });
}

test('a cancel while the body is arriving is reported as cancelled', async (t) => {
  t.mock.method(globalThis, 'fetch', async (_url, { signal }) => stalledAnswer(signal));
  const cancel = new AbortController();
  const answer = lookupDomain(request, cancel.signal);
  setTimeout(() => cancel.abort(), 10);
  assert.equal((await answer).code, 'cancelled');
});

test('a body that is not JSON is reported as unreadable', async (t) => {
  t.mock.method(globalThis, 'fetch', async () => new Response('<html>', { status: 200 }));
  assert.equal((await lookupDomain(request, new AbortController().signal)).code, 'unexpected');
});
