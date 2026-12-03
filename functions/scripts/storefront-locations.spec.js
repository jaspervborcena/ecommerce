import assert from 'node:assert/strict';
import test from 'node:test';
import { buildStorefrontLocations } from '../lib/storefront-locations.js';

const companyId = 'company-1';

test('returns active branches for active stores without duplicate store cards', () => {
  const locations = buildStorefrontLocations(
    companyId,
    [{
      id: 'store-1',
      data: { companyId, status: 'active', storeName: 'Tovrika', branchName: 'Main', address: 'Store address' }
    }],
    [
      {
        id: 'branch-1',
        data: {
          companyId,
          storeId: 'store-1',
          name: 'Pasig Branch',
          isActive: true,
          address: { street: '23 Rissa St', city: 'Pasig', state: 'Metro Manila' },
          settings: { operatingHours: [{ isOpen: true, openTime: '09:00', closeTime: '18:00' }] }
        }
      },
      {
        id: 'branch-inactive',
        data: { companyId, storeId: 'store-1', name: 'Closed Branch', isActive: false }
      }
    ]
  );

  assert.deepEqual(locations, [{
    id: 'branch-1',
    branchId: 'branch-1',
    companyId,
    branchName: 'Pasig Branch',
    address: '23 Rissa St, Pasig, Metro Manila',
    status: 'active',
    storeHours: '09:00 - 18:00',
    storeId: 'store-1'
  }]);
});

test('keeps active legacy store locations when no active branch exists', () => {
  const locations = buildStorefrontLocations(
    companyId,
    [
      {
        id: 'store-1',
        data: { companyId, status: 'active', storeName: 'Tovrika', branchName: 'Main Branch', address: 'Pasig' }
      },
      {
        id: 'store-inactive',
        data: { companyId, status: 'inactive', storeName: 'Inactive Store', branchName: 'Closed' }
      }
    ],
    [{ id: 'branch-inactive', data: { companyId, storeId: 'store-1', isActive: false, name: 'Closed' } }]
  );

  assert.deepEqual(locations, [{
    id: 'store-1',
    companyId,
    branchName: 'Main Branch',
    address: 'Pasig',
    status: 'active',
    storeHours: 'Hours not listed',
    storeId: 'store-1'
  }]);
});
