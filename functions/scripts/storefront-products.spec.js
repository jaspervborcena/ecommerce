import assert from 'node:assert/strict';
import test from 'node:test';
import { toPublicStorefrontProduct } from '../lib/storefront-products.js';

test('exposes active products attached to the validated store despite stale company metadata', () => {
  const product = toPublicStorefrontProduct('product-1', {
    companyId: 'old-company-id',
    storeId: 'store-1',
    status: 'active',
    productName: 'Coffee',
    sellingPrice: 125,
    uid: 'private-owner-id'
  }, 'store-1');

  assert.deepEqual(product, {
    id: 'product-1',
    storeId: 'store-1',
    productName: 'Coffee',
    sellingPrice: 125,
    currency: 'PHP'
  });
});

test('does not expose inactive products or products attached to another store', () => {
  const inactive = toPublicStorefrontProduct('product-1', {
    storeId: 'store-1',
    status: 'inactive',
    productName: 'Coffee',
    sellingPrice: 125
  }, 'store-1');
  const otherStore = toPublicStorefrontProduct('product-2', {
    storeId: 'store-2',
    status: 'active',
    productName: 'Tea',
    sellingPrice: 90
  }, 'store-1');

  assert.equal(inactive, null);
  assert.equal(otherStore, null);
});
