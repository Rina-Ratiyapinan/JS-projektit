import { COOKIE_CONSENT_KEY } from '@/utils/cookieConsent';
import { useEffect, useState } from 'react';

export const useCookieConsent = () => {
  const [hasConsent, setHasConsent] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkConsent = () => {
      const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
      setHasConsent(consentStatus === 'true');
      setIsLoading(false);
    };

    checkConsent();

    // Listen for storage changes (if user accepts/declines in another tab)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === COOKIE_CONSENT_KEY) {
        setHasConsent(e.newValue === 'true');
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return { hasConsent, isLoading };
};

export default useCookieConsent;
