// The request builder's memory, on a stand-in for the browser's storage.
import assert from 'node:assert/strict';
import test from 'node:test';
import { loadBuilder, saveBuilder } from '../src/io/store.js';

function withStorage(t, storage) {
  const before = Object.getOwnPropertyDescriptor(globalThis, 'sessionStorage');
  Object.defineProperty(globalThis, 'sessionStorage', { value: storage, configurable: true });
  t.after(() => (before ? Object.defineProperty(globalThis, 'sessionStorage', before) : delete globalThis.sessionStorage));
}

function memory() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

test('the builder comes back with the same list, tab, engine and persona', (t) => {
  withStorage(t, memory());
  const state = { list: 'channel.io\ntoss.im', engine: 'shopify', format: 'n8n', personas: { b2b: 'security_grc', shopify: 'general_dtc' } };
  saveBuilder(state);
  assert.deepEqual(loadBuilder(), state);
});

test('a new builder starts with the choice made in the live tester, and keeps its own later', (t) => {
  withStorage(t, memory());
  const personas = { b2b: 'security_grc', shopify: 'general_dtc' };
  assert.deepEqual(loadBuilder(personas).personas, personas);
  saveBuilder({ ...loadBuilder(), personas: { b2b: 'general_b2b', shopify: 'cro_agency' } });
  assert.deepEqual(loadBuilder(personas).personas, { b2b: 'general_b2b', shopify: 'cro_agency' });
});

test('damaged or blocked storage starts an empty builder', (t) => {
  const start = { list: '', engine: 'b2b', format: 'curl', personas: { b2b: 'dev_ai_tools', shopify: 'cro_agency' } };
  for (const raw of [null, '{', '5', '{"list":5,"engine":"x","format":"toString","personas":null}']) {
    withStorage(t, { getItem: () => raw });
    assert.deepEqual(loadBuilder(), start, String(raw));
  }
  withStorage(t, { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } });
  saveBuilder(start);
  assert.deepEqual(loadBuilder(), start);
});
