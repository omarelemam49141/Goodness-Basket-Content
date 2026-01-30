// Locale config only. Safe to import from middleware (Edge).
// For Link, redirect, usePathname, useRouter use ./routing.ts in app code.
export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
