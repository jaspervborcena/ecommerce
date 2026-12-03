export interface StorefrontLocationDocument {
  id: string;
  data: Record<string, unknown>;
}

export interface StorefrontLocation {
  id: string;
  branchId?: string;
  companyId: string;
  branchName: string;
  address: string;
  status: 'active';
  storeHours: string;
  storeId: string;
}

function nonEmptyString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function formatAddress(value: unknown): string {
  if (typeof value === 'string') {
    return value.trim();
  }

  if (!value || typeof value !== 'object') {
    return '';
  }

  const address = value as Record<string, unknown>;
  return ['street', 'city', 'state', 'zipCode', 'country']
    .map(field => nonEmptyString(address[field]))
    .filter(Boolean)
    .join(', ');
}

function formatStoreHours(branch: Record<string, unknown>, store: Record<string, unknown>): string {
  const settings = branch['settings'];
  const operatingHours = settings && typeof settings === 'object'
    ? (settings as Record<string, unknown>)['operatingHours']
    : null;
  if (Array.isArray(operatingHours)) {
    const opening = operatingHours.find(slot =>
      slot && typeof slot === 'object' &&
      (slot as Record<string, unknown>)['isOpen'] === true &&
      nonEmptyString((slot as Record<string, unknown>)['openTime']) &&
      nonEmptyString((slot as Record<string, unknown>)['closeTime'])
    ) as Record<string, unknown> | undefined;
    if (opening) {
      return `${nonEmptyString(opening['openTime'])} - ${nonEmptyString(opening['closeTime'])}`;
    }
  }

  return nonEmptyString(branch['storeHours']) ||
    nonEmptyString(branch['businessHours']) ||
    nonEmptyString(branch['openingHours']) ||
    nonEmptyString(branch['hours']) ||
    nonEmptyString(store['storeHours']) ||
    'Hours not listed';
}

export function buildStorefrontLocations(
  companyId: string,
  stores: StorefrontLocationDocument[],
  branches: StorefrontLocationDocument[]
): StorefrontLocation[] {
  const activeStores = new Map<string, StorefrontLocationDocument>();
  const activeStoreIds = new Set<string>();

  for (const store of stores) {
    if (store.data['companyId'] !== companyId || store.data['status'] !== 'active') {
      continue;
    }

    activeStores.set(store.id, store);
    activeStoreIds.add(store.id);
    const storeDataId = nonEmptyString(store.data['id']);
    if (storeDataId) {
      activeStores.set(storeDataId, store);
    }
  }

  const locations: StorefrontLocation[] = [];
  const storesWithBranches = new Set<string>();

  for (const branchDocument of branches) {
    const branch = branchDocument.data;
    const storeId = nonEmptyString(branch['storeId']);
    const storeDocument = activeStores.get(storeId);
    if (branch['companyId'] !== companyId ||
        branch['isActive'] !== true ||
        !storeDocument ||
        !storeId) {
      continue;
    }

    const store = storeDocument.data;
    const branchName = nonEmptyString(branch['name']) ||
      nonEmptyString(store['branchName']) ||
      nonEmptyString(store['storeName']);
    if (!branchName) {
      continue;
    }

    locations.push({
      id: branchDocument.id,
      branchId: branchDocument.id,
      companyId,
      branchName,
      address: formatAddress(branch['address']) || nonEmptyString(store['address']),
      status: 'active',
      storeHours: formatStoreHours(branch, store),
      storeId: storeDocument.id
    });
    storesWithBranches.add(storeDocument.id);
  }

  for (const storeDocument of stores) {
    const store = storeDocument.data;
    if (store['companyId'] !== companyId ||
        store['status'] !== 'active' ||
        !activeStoreIds.has(storeDocument.id) ||
        storesWithBranches.has(storeDocument.id)) {
      continue;
    }

    const branchName = nonEmptyString(store['branchName']) || nonEmptyString(store['storeName']);
    if (!branchName) {
      continue;
    }

    locations.push({
      id: storeDocument.id,
      companyId,
      branchName,
      address: nonEmptyString(store['address']),
      status: 'active',
      storeHours: nonEmptyString(store['storeHours']) || 'Hours not listed',
      storeId: storeDocument.id
    });
  }

  return locations;
}
