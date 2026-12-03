import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { StorefrontProduct } from '../interfaces/storefront-product.interface';

@Injectable({ providedIn: 'root' })
export class StorefrontProductsService {
  async listForStore(storeId: string, companyId: string): Promise<StorefrontProduct[]> {
    const url = new URL(environment.api.storefrontProductsApi);
    url.searchParams.set('storeId', storeId);
    url.searchParams.set('companyId', companyId);
    const response = await this.request(url);
    const payload = this.asRecord(response);
    if (!Array.isArray(payload?.['products'])) {
      throw new Error('The storefront products service returned an invalid response.');
    }
    return payload['products']
      .map(product => this.toStorefrontProduct(product, storeId))
      .filter((product): product is StorefrontProduct => product !== null);
  }

  async getProduct(productId: string, companyId: string): Promise<StorefrontProduct> {
    const url = new URL(`${environment.api.storefrontProductsApi}/${encodeURIComponent(productId)}`);
    url.searchParams.set('companyId', companyId);
    const response = await this.request(url);
    const product = this.toStorefrontProduct(this.asRecord(response)?.['product']);
    if (!product) {
      throw new Error('The storefront products service returned an invalid product.');
    }
    return product;
  }

  private async request(url: URL): Promise<unknown> {
    const response = await fetch(url);
    const payload: unknown = await response.json();
    if (!response.ok) {
      const error = this.asRecord(payload)?.['error'];
      throw new Error(typeof error === 'string' ? error : 'Could not load storefront products.');
    }
    return payload;
  }

  private toStorefrontProduct(value: unknown, expectedStoreId?: string): StorefrontProduct | null {
    const product = this.asRecord(value);
    if (typeof product?.['id'] !== 'string' ||
        typeof product['storeId'] !== 'string' ||
        (expectedStoreId && product['storeId'] !== expectedStoreId) ||
        typeof product['productName'] !== 'string' ||
        typeof product['sellingPrice'] !== 'number' ||
        !Number.isFinite(product['sellingPrice'])) {
      return null;
    }
    return {
      id: product['id'],
      storeId: product['storeId'],
      productName: product['productName'],
      sellingPrice: product['sellingPrice'],
      currency: typeof product['currency'] === 'string' ? product['currency'] : 'PHP',
      imageUrl: typeof product['imageUrl'] === 'string' ? product['imageUrl'] : undefined,
      shortDescription: typeof product['shortDescription'] === 'string' ? product['shortDescription'] : undefined,
      description: typeof product['description'] === 'string' ? product['description'] : undefined,
      skuId: typeof product['skuId'] === 'string' ? product['skuId'] : undefined,
      category: typeof product['category'] === 'string' ? product['category'] : undefined
    };
  }

  private asRecord(value: unknown): Record<string, unknown> | null {
    return value !== null && typeof value === 'object' && !Array.isArray(value)
      ? value as Record<string, unknown>
      : null;
  }
}
