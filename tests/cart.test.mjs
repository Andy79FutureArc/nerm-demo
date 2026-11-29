import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));

// Exercise the actual TypeScript model with the project's existing compiler.
function loadTs(name) {
  const file = path.resolve(testDirectory, '../lib', name + '.ts');
  const code = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const compiledModule = { exports: {} };
  new Function('require', 'module', 'exports', code)((id) => loadTs(id.slice(2)), compiledModule, compiledModule.exports);
  return compiledModule.exports;
}
const catalog = loadTs('constants');
const { addPassToCart, changeCartQty, cartLineDetails } = loadTs('cart');
const total = (entries) => entries.reduce((sum, line) => sum + line.qty * line.item.priceInr, 0);

test('catalog keeps rider prices and public eligibility/camping wording', () => {
  const byId = Object.fromEntries(catalog.TICKET_TIERS.map((tier) => [tier.id, tier]));
  assert.equal(catalog.TICKET_TIERS.length, 6);
  assert.deepEqual(['rider', 'rider-camping', 'vip'].map((id) => byId[id].priceInr), [4999, 7999, 12999]);
  assert.deepEqual(['public-day', 'public-three-day', 'public-camping'].map((id) => byId[id].priceInr), [1499, 2999, 5499]);
  for (const tier of catalog.TICKET_TIERS.filter((tier) => tier.audience === 'Public')) {
    assert(tier.features.some((feature) => feature.includes('LIVE MUSIC')));
    assert(tier.features.some((feature) => feature.includes('FESTIVAL GROUNDS')));
    assert(!tier.features.some((feature) => /RIDES|COMMUNITY/.test(feature)));
  }
  assert(byId['public-camping'].features.includes(byId['rider-camping'].features.find((feature) => feature.includes('CAMPING'))));
  assert.deepEqual(catalog.TICKET_TIERS.filter((tier) => tier.popular).map((tier) => tier.id), ['rider-camping', 'public-three-day']);
});

test('rider and public day lines keep selection, combine only matching variants and total correctly', () => {
  let entries = addPassToCart([], 'rider', 'Rider');
  entries = addPassToCart(entries, 'public-day', 'Public', 'Day 2');
  entries = addPassToCart(entries, 'public-day', 'Public', 'Day 3');
  entries = addPassToCart(entries, 'public-day', 'Public', 'Day 2');
  assert.equal(entries.length, 3);
  assert.equal(entries[1].qty, 2);
  assert.equal(cartLineDetails(entries[0]), 'Rider');
  assert.equal(cartLineDetails(entries[1]), 'Public · Day 2');
  assert.equal(total(entries), 9496);
  entries = changeCartQty(entries, entries[1].id, -2);
  assert.equal(entries.length, 2);
  assert.equal(entries[1].day, 'Day 3');
  assert.equal(total(entries), 6498);
});

test('VIP merges across audience tabs as the same Everyone item', () => {
  let entries = addPassToCart([], 'vip', 'Rider');
  entries = addPassToCart(entries, 'vip', 'Public');
  assert.equal(entries.length, 1);
  assert.equal(entries[0].id, 'pass:vip');
  assert.equal(entries[0].audience, 'Everyone');
  assert.equal(entries[0].qty, 2);
  assert.equal(total(entries), 25998);
});

test('invalid pass/day choices do not enter cart; pass quantity cap and merch operations stay intact', () => {
  assert.deepEqual(addPassToCart([], 'public-day', 'Public'), []);
  assert.deepEqual(addPassToCart([], 'public-day', 'Public', 'Day 4'), []);
  assert.deepEqual(addPassToCart([], 'rider', 'Public'), []);
  let entries = addPassToCart([], 'public-day', 'Public', 'Day 1');
  entries = changeCartQty(entries, entries[0].id, 50);
  assert.equal(entries[0].qty, 5);
  const merch = catalog.MERCH_ITEMS[0];
  entries = changeCartQty(entries, merch.id, 2);
  assert.equal(entries[1].kind, 'merch');
  assert.equal(entries[1].qty, 2);
  assert.equal(total(entries), 5 * 1499 + 2 * merch.priceInr);
  entries = changeCartQty(entries, merch.id, -3);
  assert.equal(entries.length, 1);
});
