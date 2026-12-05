import test from 'node:test';
import assert from 'node:assert/strict';
import { checkLink } from '../lib/linkChecker.js';

test('linkChecker refuses link-local metadata IP http://169.254.169.254/', async () => {
  const res = await checkLink('http://169.254.169.254/');
  assert.equal(res.ok, false);
  assert.equal(res.finalUrl, null);
});

test('linkChecker refuses loopback http://localhost:8080/', async () => {
  const res = await checkLink('http://localhost:8080/');
  assert.equal(res.ok, false);
  assert.equal(res.finalUrl, null);
});
