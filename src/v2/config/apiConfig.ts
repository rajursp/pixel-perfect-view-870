/**
 * V2 API base URLs. Flip USE_PROD_API_URLS to switch every host at once.
 * Never hardcode hosts inside feature ApiService files — import from here.
 */

type ApiBaseUrls = {
  auth: string;
  offer: string;
  fareEngine: string;
  admin: string;
  search: string;
};

const API_BASE_URLS_TEST: ApiBaseUrls = {
  auth: "https://duri-test-auth-api.greenmushroom-6e319197.eastasia.azurecontainerapps.io",
  offer: "https://duri-test-server-api.greenmushroom-6e319197.eastasia.azurecontainerapps.io",
  fareEngine: "https://duri-test-fe-api.greenmushroom-6e319197.eastasia.azurecontainerapps.io",
  admin: "https://duri-test-admin-api.greenmushroom-6e319197.eastasia.azurecontainerapps.io",
  search: "https://duri-test-search-api.greenmushroom-6e319197.eastasia.azurecontainerapps.io",
};

const API_BASE_URLS_PROD: ApiBaseUrls = {
  auth: "https://duri-prod-auth-apiapp.azurewebsites.net",
  offer: "https://duri-prod-core-apiapp.azurewebsites.net",
  fareEngine: "https://duri-prod-fe-apiapp.azurewebsites.net",
  admin: "https://duri-prod-admin-apiapp.azurewebsites.net",
  search: "https://duri-prod-search-api.jollysky-bd2991cd.centralindia.azurecontainerapps.io",
};

/** Single flip: false = TEST stack, true = PROD stack. */
export const USE_PROD_API_URLS = false;

const normalize = (url: string) => url.trim().replace(/\/+$/, "");

const urls = USE_PROD_API_URLS ? API_BASE_URLS_PROD : API_BASE_URLS_TEST;

export const AUTH_API_BASE = normalize(urls.auth);
export const OFFER_API_BASE = normalize(urls.offer);
export const CORE_API_BASE = OFFER_API_BASE;
/** Dedicated Search API host — used by Progressive search calls. */
export const SEARCH_API_BASE = normalize(urls.search);
export const FARE_ENGINE_API_BASE = normalize(urls.fareEngine);
export const ADMIN_API_BASE = normalize(urls.admin);

/** Guest phone used by the universal (test) token endpoint. */
export const GUEST_AUTH_PHONE = "9381570951";
