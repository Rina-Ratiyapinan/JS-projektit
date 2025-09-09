import type { CurrentUser } from '@/models/user';
import { getLocale } from 'umi';

/**
 * Reliable language detection with fallback chain
 * Priority order:
 * 1. User's stored locale from backend (most reliable)
 * 2. User's explicit choice in localStorage
 * 3. UmiJS getLocale (framework detection)
 * 4. Browser's navigator.language
 * 5. Final fallback to 'en-US'
 */
export const getUserLanguage = (currentUser?: CurrentUser): string => {
  // 1. First priority: User's stored locale from backend (most reliable)
  if (currentUser?.locale) {
    return window.utils.findProperLanguage(currentUser.locale);
  }

  // 2. Second priority: User's explicit choice in localStorage
  const savedLang = localStorage.getItem('currentLang');
  if (savedLang) {
    return window.utils.findProperLanguage(savedLang);
  }

  // 3. Third priority: UmiJS getLocale (framework detection)
  const umiLocale = getLocale();
  if (umiLocale) {
    return window.utils.findProperLanguage(umiLocale);
  }

  // 4. Fallback: Browser language
  const browserLang = navigator.language || navigator.languages?.[0];
  if (browserLang) {
    return window.utils.findProperLanguage(browserLang);
  }

  // 5. Final fallback
  return 'en-US';
};

/**
 * Hook version for React components that need language detection with automatic updates
 */
export const useUserLanguage = (currentUser?: CurrentUser): string => {
  return getUserLanguage(currentUser);
};

/**
 * Get language from just localStorage and browser (for components without user context)
 */
export const getLanguageWithoutUser = (): string => {
  // 1. User's explicit choice in localStorage
  const savedLang = localStorage.getItem('currentLang');
  if (savedLang) {
    return window.utils.findProperLanguage(savedLang);
  }

  // 2. UmiJS getLocale (framework detection)
  const umiLocale = getLocale();
  if (umiLocale) {
    return window.utils.findProperLanguage(umiLocale);
  }

  // 3. Browser language
  const browserLang = navigator.language || navigator.languages?.[0];
  if (browserLang) {
    return window.utils.findProperLanguage(browserLang);
  }

  // 4. Final fallback
  return 'en-US';
};
