export function toPublicStorefrontProduct(
  productId: string,
  product: Record<string, unknown>,
  storeId: string
): Record<string, unknown> | null {
  const productStoreId = typeof product['storeId'] === 'string' ? product['storeId'].trim() : '';
  const productName = typeof product['productName'] === 'string' ? product['productName'].trim() : '';
  const sellingPrice = product['sellingPrice'];
  if (product['status'] !== 'active' ||
      productStoreId !== storeId ||
      !productName ||
      typeof sellingPrice !== 'number' ||
      !Number.isFinite(sellingPrice)) {
    return null;
  }

  const publicProduct: Record<string, unknown> = {
    id: productId,
    storeId,
    productName,
    sellingPrice,
    currency: typeof product['currency'] === 'string' && product['currency'].trim()
      ? product['currency'].trim()
      : 'PHP'
  };
  for (const field of ['shortDescription', 'description', 'skuId', 'category', 'unitType', 'imageUrl']) {
    const value = product[field];
    if (typeof value === 'string' && value.trim()) {
      publicProduct[field] = value.trim();
    }
  }
  return publicProduct;
}
