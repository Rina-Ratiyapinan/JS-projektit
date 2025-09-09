import { getCookieConsent } from './cookieConsent';

// Wrapper for analytics functions that respect cookie consent
export const withCookieConsent = (analyticsFunction: () => void) => {
  return () => {
    if (getCookieConsent()) {
      analyticsFunction();
    } else {
      console.log('Analytics function blocked - no cookie consent');
    }
  };
};

// Safe analytics tracking functions
export const trackEvent = (category: string, action: string, name?: string, value?: number) => {
  if (getCookieConsent() && window._paq) {
    window._paq.push(['trackEvent', category, action, name, value]);
  }
};

export const trackPageView = (title?: string) => {
  if (getCookieConsent() && window._paq) {
    if (title) {
      window._paq.push(['setDocumentTitle', title]);
    }
    window._paq.push(['trackPageView']);
  }
};

export const setCustomVariable = (
  index: number,
  name: string,
  value: string,
  scope: 'visit' | 'page' = 'page',
) => {
  if (getCookieConsent() && window._paq) {
    window._paq.push(['setCustomVariable', index, name, value, scope]);
  }
};

// Function to safely load third-party scripts only with consent
export const loadThirdPartyScript = (src: string, id?: string) => {
  if (!getCookieConsent()) {
    console.log(`Third-party script blocked: ${src}`);
    return;
  }

  // Check if script already exists
  if (id && document.getElementById(id)) {
    return;
  }

  const script = document.createElement('script');
  script.src = src;
  script.async = true;
  if (id) script.id = id;

  document.head.appendChild(script);
};

export default {
  withCookieConsent,
  trackEvent,
  trackPageView,
  setCustomVariable,
  loadThirdPartyScript,
};
