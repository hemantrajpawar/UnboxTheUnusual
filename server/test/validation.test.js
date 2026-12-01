import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiry } from '../src/utils/validateEnquiry.js';
import { products } from '../src/data/products.js';
import { categories } from '../src/data/categories.js';
import { existsSync } from 'node:fs';
const valid = { name: ' Test User ', email: 'test@example.com', phone: '+919876543210', product: 'Gobo Projector', message: 'Please share more details.', website: '', elapsedMs: 3000 };
test('valid enquiry is trimmed, allowlisted and contains no spam fields', () => {
  const { data } = validateEnquiry({ ...valid, status: 'closed' });
  assert.equal(data.name, 'Test User'); assert.equal(data.email, valid.email); assert.equal(data.status, undefined); assert.equal(data.elapsedMs, undefined);
});
test('optional contact fields may be omitted', () => { const { data } = validateEnquiry({ ...valid, phone: undefined, product: undefined }); assert.equal(data.phone, ''); assert.equal(data.product, ''); });
test('rejects missing, malformed, oversized or automated submissions', () => {
  for (const body of [null, [], {}, { ...valid, email:'a@' }, { ...valid, email: { $ne: null } }, { ...valid, name: 'x' }, { ...valid, phone:'bad' }, { ...valid, message:'hi' }, { ...valid, message:'a'.repeat(2001) }, { ...valid, website:'spam' }, { ...valid, elapsedMs:200 }, { ...valid, elapsedMs:'3000' }]) assert.ok(validateEnquiry(body).error);
});
test('catalogue preserves source products, prices and categories', () => {
  assert.deepEqual(products.map(p=>p.slug), ['gobo-projector','solar-mandala-lamp']);
  assert.deepEqual(products.map(p=>p.variants.map(v=>v.price)), [[11999,15999,19999],[499,1399,1849]]);
  assert.equal(categories.length,6); assert.deepEqual(categories.filter(c=>c.available).map(c=>c.name),['Lighting']);
  for (const product of products) { assert.equal(product.startingPrice, Math.min(...product.variants.map(v=>v.price))); assert.ok(product.faqs.length); }
});
test('all seeded images point to existing local files', () => {
  const paths = [...products.flatMap(p=>[p.image,p.altImage,...p.gallery.map(g=>g.src)]), ...categories.map(c=>c.image)];
  for (const path of paths) { assert.match(path,/^\/images\/[a-z-]+\.png$/); assert.ok(existsSync(new URL(`../../client/public${path}`, import.meta.url)),path); }
  assert.ok(existsSync(new URL('../../client/public/images/image-unavailable.svg', import.meta.url)));
});
