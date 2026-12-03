// Development environment configuration for Tovrika.

export const environment = {
  production: false,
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
    baseUrl: "",
    ordersApi: "",
    directOrdersApi: "",
    lalamoveQuoteApi: "https://get-lalamove-quote-3ao45uhsoq-de.a.run.app",
    mayaDynamicQrApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/maya/qr",
    mayaPublicApiKey: "pk-MOfNKu3FmHMVHtjyjG7vhr7vFevRkWxmxYL1Yq6iFk5",
    storefrontOrdersApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/orders",
    storefrontProductsApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/products",
    storefrontPickupApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/pickup-details",
    storefrontLocationsApi: "https://asia-east1-jasperpos-1dfd5.cloudfunctions.net/integrations/v1/storefront/locations",
  },
  inventory: {
    reconciliationMode: 'recon' as 'legacy' | 'recon'
  },
  paypal: {
    clientId: 'ASj0btqJ9ctHcaXO19btNq5AiAPcvMJ-V-xqq9atKiuiJ2uGQ0JoAHlCXWwM_m5_Zdmn9CQkYxQkiQGu',
    sandbox: true,
    apiUrl: '/paypal'
  }
};
