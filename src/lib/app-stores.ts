export const DURI_APP_STORES = {
  ios: "https://apps.apple.com/in/app/duri/id6755706995",
  android: "https://play.google.com/store/apps/details?id=com.hst.duriapp",
} as const;

/** Only the download page may automatically leave the website. */
export function getAppStoreRedirect(pathname: string, userAgent: string): string | null {
  if (pathname.replace(/\/$/, "") !== "/download-app") return null;
  if (/iPhone/i.test(userAgent)) return DURI_APP_STORES.ios;
  if (/Android/i.test(userAgent)) return DURI_APP_STORES.android;
  return null;
}
