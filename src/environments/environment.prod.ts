// Production environment configuration
export const environment = {
  production: true,
  version: '1.0.2',
  companyId: 'uLShklrYxsnaemP54cBN',
  companySlug: 'tovrika',
  firebase: {
    apiKey: "AIzaSyDNIYovvzNKVj40h99kxOHu5yfEUzx7OYA",
    authDomain: "jasperpos-1dfd5.firebaseapp.com",
    projectId: "jasperpos-1dfd5",
    storageBucket: "jasperpos-1dfd5.firebasestorage.app",
    messagingSenderId: "251258556341",
    appId: "1:251258556341:web:28cdcafbdb4ad89675d3fc",
    measurementId: "G-MG8T2RZ051"
  },
  googleMaps: {
    apiKey: "AIzaSyDNIYovvzNKVj40h99kxOHu5yfEUzx7OYA"
  },
  api: {
    // Disabled in frontend; production builds should avoid calling Cloud Functions from the UI directly.
    baseUrl: "",
    ordersApi: "",
    // directOrdersApi intentionally disabled for Firestore-only Sales Summary
    directOrdersApi: "",
    lalamoveQuoteApi: "https://get-lalamove-quote-7bpeqovfmq-de.a.run.app",
    mayaDynamicQrApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/maya/qr",
    mayaPublicApiKey: "",
    storefrontOrdersApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/orders",
    storefrontProductsApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/products",
    storefrontPickupApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/pickup-details",
    storefrontLocationsApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/locations",
  },
  inventory: {
    // reconciliationMode: 'legacy' uses client-side FIFO; 'recon' defers to Cloud Function with tracking
    reconciliationMode: 'recon' as 'legacy' | 'recon'
  },
  paypal: {
    // Production should load the live client ID from the Cloud Function config endpoint
    clientId: '',
    sandbox: false,
    // Production should call the Cloud Functions base URL directly
    apiUrl: 'https://asia-east1-jasperpos-1dfd5.cloudfunctions.net'
  }
};
