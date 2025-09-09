// Early cookie consent initialization - must be loaded before any third-party scripts
// This script blocks all third-party scripts before they can set cookies

(function () {
  const COOKIE_CONSENT_KEY = 'loruprivacyaccepted';

  // Check if user has already given consent
  function hasConsent() {
    try {
      return localStorage.getItem(COOKIE_CONSENT_KEY) === 'true';
    } catch (e) {
      return false;
    }
  }

  // If no consent, immediately start blocking
  if (!hasConsent()) {
    // List of domains to block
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
      'doubleclick.net',
      'googlesyndication.com',
    ];

    // Block script loading
    const originalCreateElement = document.createElement;
    document.createElement = function (tagName, options) {
      const element = originalCreateElement.call(this, tagName, options);

      if (tagName && tagName.toLowerCase() === 'script') {
        // Override src setter
        let originalSrc = '';
        Object.defineProperty(element, 'src', {
          get: function () {
            return originalSrc;
          },
          set: function (value) {
            if (value && !hasConsent()) {
              const isBlocked = blockedDomains.some((domain) => value.includes(domain));
              if (isBlocked) {
                console.log('🍪 Blocked third-party script (no consent):', value);
                element.setAttribute('data-src', value);
                element.setAttribute('data-blocked', 'true');
                return; // Don't set the src
              }
            }
            originalSrc = value;
            element.setAttribute('src', value);
          },
        });

        // Also override setAttribute for src
        const originalSetAttribute = element.setAttribute;
        element.setAttribute = function (name, value) {
          if (name === 'src' && value && !hasConsent()) {
            const isBlocked = blockedDomains.some((domain) => value.includes(domain));
            if (isBlocked) {
              console.log('🍪 Blocked third-party script via setAttribute (no consent):', value);
              originalSetAttribute.call(this, 'data-src', value);
              originalSetAttribute.call(this, 'data-blocked', 'true');
              return;
            }
          }
          originalSetAttribute.call(this, name, value);
        };
      }

      return element;
    };

    // Also override appendChild to catch dynamically added scripts
    const originalAppendChild = Node.prototype.appendChild;
    Node.prototype.appendChild = function (child) {
      if (child.tagName === 'SCRIPT' && child.src && !hasConsent()) {
        const isBlocked = blockedDomains.some((domain) => child.src.includes(domain));
        if (isBlocked) {
          console.log('🍪 Blocked script appendChild (no consent):', child.src);
          child.setAttribute('data-src', child.src);
          child.setAttribute('data-blocked', 'true');
          child.removeAttribute('src');
        }
      }
      return originalAppendChild.call(this, child);
    };

    console.log('🍪 Cookie consent: Third-party script blocking active');
  } else {
    console.log('🍪 Cookie consent: User has already consented, scripts allowed');
  }
})();
