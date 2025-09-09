// Cookie consent management utility

declare global {
  interface Window {
    cookieConsent?: boolean;
    _paq?: any[];
    Stripe?: any;
    gtag?: any;
  }
}

export const COOKIE_CONSENT_KEY = 'loruprivacyaccepted';

export const getCookieConsent = (): boolean => {
  return localStorage.getItem(COOKIE_CONSENT_KEY) === 'true';
};

export const enableAnalytics = (): void => {
  if (window._paq) {
    window._paq.push(['rememberConsentGiven']);
    window._paq.push(['setConsentGiven']);
  }
  console.log('Analytics enabled after user consent');
};

export const disableAnalytics = (): void => {
  if (window._paq) {
    window._paq.push(['forgetConsentGiven']);
    window._paq.push(['requireConsent']);
  }
  console.log('Analytics disabled - user declined consent');
};

export const enableThirdPartyServices = (): void => {
  // Remove blocking from scripts that were prevented from loading
  const blockedScripts = document.querySelectorAll('script[data-blocked="true"]');
  blockedScripts.forEach((script) => {
    const newScript = document.createElement('script');
    const src = script.getAttribute('data-src');
    if (src) {
      newScript.src = src;
      newScript.async = true;
      script.parentNode?.replaceChild(newScript, script);
    }
  });

  console.log('Third-party services enabled after user consent');
};

export const clearAllNonEssentialCookies = (): void => {
  // Clear all cookies except essential ones
  const cookies = document.cookie.split(';');

  // Essential cookies that should not be cleared
  const essentialCookies = [
    COOKIE_CONSENT_KEY,
    'umi_locale',
    'loru-jwt',
    'XSRF-TOKEN',
    'connect.sid',
    // Add other essential cookies here
  ];

  cookies.forEach((cookie) => {
    const eqPos = cookie.indexOf('=');
    const name = eqPos > -1 ? cookie.substr(0, eqPos).trim() : cookie.trim();

    // Don't clear essential cookies
    if (!essentialCookies.some((essential) => name.includes(essential))) {
      // Clear for all possible domains and paths
      const domains = [
        window.location.hostname,
        `.${window.location.hostname}`,
        '.google.com',
        '.googleapis.com',
        '.gstatic.com',
        '.stripe.com',
        '.accounts.google.com',
      ];

      const paths = ['/', '/games', '/user'];

      domains.forEach((domain) => {
        paths.forEach((path) => {
          document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=${path};domain=${domain}`;
        });
      });

      // Also clear without domain/path specification
      document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/`;
    }
  });

  console.log('Non-essential cookies cleared');
};

export const blockThirdPartyScripts = (): void => {
  // List of third-party domains to block
  const blockedDomains = [
    'googleapis.com',
    'gstatic.com',
    'google.com',
    'stripe.com',
    'js.stripe.com',
    'accounts.google.com',
    'analytics.google.com',
    'googleanalytics.com',
    'googletagmanager.com',
    'facebook.com',
    'connect.facebook.net',
    'youtube.com',
    'ytimg.com',
  ];

  // Override script creation to block third-party scripts
  const originalCreateElement = document.createElement;
  document.createElement = function (tagName: string, ...args: any[]) {
    const element = originalCreateElement.call(this, tagName, ...args);

    if (tagName.toLowerCase() === 'script') {
      const originalSetAttribute = element.setAttribute;
      element.setAttribute = function (name: string, value: string) {
        if (name === 'src' && !getCookieConsent()) {
          // Check if the script is from a blocked domain
          const isBlocked = blockedDomains.some((domain) => value.includes(domain));
          if (isBlocked) {
            // Store the src for later loading if consent is given
            this.setAttribute('data-src', value);
            this.setAttribute('data-blocked', 'true');
            console.log(`Blocked third-party script: ${value}`);
            return;
          }
        }
        originalSetAttribute.call(this, name, value);
      };
    }

    return element;
  };
};

export const setCookieConsent = (consent: boolean): void => {
  localStorage.setItem(COOKIE_CONSENT_KEY, consent.toString());
  window.cookieConsent = consent;

  if (consent) {
    enableAnalytics();
    enableThirdPartyServices();
  } else {
    disableAnalytics();
    clearAllNonEssentialCookies();
  }
};

export const initializeCookieConsent = (): void => {
  const consent = getCookieConsent();
  window.cookieConsent = consent;

  // Block scripts immediately if no consent
  if (!consent) {
    blockThirdPartyScripts();
  }

  if (consent) {
    enableAnalytics();
    enableThirdPartyServices();
  } else {
    disableAnalytics();
  }
};

export const reopenCookieModal = (): void => {
  console.log('Reopening cookie modal...');
  // Remove the stored consent to show the modal again
  localStorage.removeItem(COOKIE_CONSENT_KEY);
  window.cookieConsent = false;

  // Dispatch a custom event to notify the app about consent change
  window.dispatchEvent(
    new CustomEvent('cookieConsentChanged', {
      detail: { hasConsent: false },
    }),
  );

  // Small delay then reload to ensure event is processed
  setTimeout(() => {
    window.location.reload();
  }, 100);
};
