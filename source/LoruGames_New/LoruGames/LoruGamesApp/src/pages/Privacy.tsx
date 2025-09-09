import type { ConnectState } from '@/models/connect';
import { useEffect, useMemo } from 'react';
import { getLocale, useSelector } from 'umi';

export default () => {
  const { currentUser } = useSelector((state: ConnectState) => state.user);

  // More reliable language detection with fallback chain
  const selectedLang = useMemo(() => {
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
  }, [currentUser?.locale]);

  const pdfLink = `${(window.urls as any).storagePDF}${selectedLang}_PrivacyPolicy.pdf`;

  useEffect(() => {
    const checkPdfLinkAndRedirect = async (url: string) => {
      try {
        const response = await fetch(url, {
          method: 'HEAD', // Use HEAD to make a lightweight request, we don't need to download the content
        });
        if (response.ok) {
          // If the PDF exists, redirect the user
          document.location.replace(url);
        } else {
          // Handle the case where the PDF does not exist
          document.location.replace(`${(window.urls as any).storagePDF}en-US_PrivacyPolicy.pdf`);
          // Optionally, redirect to a fallback URL or show an error message
        }
      } catch (error) {
        console.error('Error checking PDF link:', error);
        // Handle any errors that occurred during the fetch
      }
    };

    checkPdfLinkAndRedirect(pdfLink);
  }, [pdfLink]);
  return null;
};
