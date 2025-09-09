import { getCookieConsent } from '@/utils/cookieConsent';

// Consent-aware Stripe loader
const loadStripeWithConsent = (publishableKey: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    if (!getCookieConsent()) {
      reject(new Error('Cookie consent required for Stripe'));
      return;
    }

    // Check if Stripe is already loaded
    if (window.Stripe) {
      resolve(window.Stripe(publishableKey));
      return;
    }

    // Dynamically load Stripe script
    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/';
    script.async = true;

    script.onload = () => {
      if (window.Stripe) {
        resolve(window.Stripe(publishableKey));
      } else {
        reject(new Error('Stripe failed to load'));
      }
    };

    script.onerror = () => {
      reject(new Error('Failed to load Stripe script'));
    };

    document.head.appendChild(script);
  });
};

// Original Stripe function but with consent checking
const stripeDoPurchase = function (licenseCount: number, type: 'monthly' | 'yearly') {
  // Check cookie consent before proceeding with payment
  if (!getCookieConsent()) {
    // Show a message that payment requires consent
    alert('Payment processing requires cookie consent. Please accept cookies to continue.');
    return Promise.reject(new Error('Cookie consent required for payment processing'));
  }

  // If a fetch error occurs, log it to the console
  const handleFetchResult = function (result: Response) {
    if (!result.ok) {
      return result.json().then(function (json) {
        if (json.error && json.error.message) {
          throw new Error(result.url + ' ' + result.status + ' ' + json.error.message);
        }
      });
    }
    return result.json();
  };

  // Create a Checkout Session with the selected plan ID
  const createCheckoutSession = function (priceId: string, sessionCount: number) {
    return fetch('/api/stripe/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: localStorage.getItem('loru-jwt')
          ? `Bearer ${localStorage.getItem('loru-jwt')}`
          : '',
      },
      body: JSON.stringify({
        priceId: priceId,
        count: sessionCount,
      }),
    }).then(handleFetchResult);
  };

  // Handle any errors returned from Checkout
  const handleResult = function (result: any) {
    if (result.error) {
      const displayError = document.getElementById('error-message');
      if (displayError) {
        displayError.textContent = result.error.message;
      }
    }
  };

  // Only proceed if consent is given
  return fetch('/api/stripe/setup')
    .then(handleFetchResult)
    .then(function (json) {
      const { publishableKey, monthlyPrice, yearlyPrice } = json;

      // Dynamically load Stripe only with consent
      return loadStripeWithConsent(publishableKey).then((stripe) => {
        if (!stripe) {
          throw new Error('Stripe failed to load');
        }

        return createCheckoutSession(
          type == 'yearly' ? yearlyPrice : monthlyPrice,
          licenseCount,
        ).then(function (data) {
          return stripe
            .redirectToCheckout({
              sessionId: data.sessionId,
            })
            .then(handleResult);
        });
      });
    });
};

// Consent-aware wrapper for any Stripe operations
export const withStripeConsent = (stripeFunction: () => Promise<any>) => {
  return () => {
    if (!getCookieConsent()) {
      console.log('Stripe operation blocked - no cookie consent');
      return Promise.reject(new Error('Cookie consent required for payment processing'));
    }
    return stripeFunction();
  };
};

// Export the consent-aware version
export { stripeDoPurchase };

// Global type declaration for Stripe
declare global {
  interface Window {
    Stripe?: any;
  }
}
