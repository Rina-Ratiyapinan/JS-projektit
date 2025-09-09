const stripeDoPurchase = function (count: number, type: 'monthly' | 'yearly') {
  // If a fetch error occurs, log it to the console
  const handleFetchResult = function (result) {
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
  const createCheckoutSession = function (priceId: string, count: number) {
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
        count: count,
      }),
    }).then(handleFetchResult);
  };

  // Handle any errors returned from Checkout
  const handleResult = function (result) {
    if (result.error) {
      const displayError = document.getElementById('error-message');
      displayError.textContent = result.error.message;
    }
  };

  // fetch(window.dev ? '/api/stripe/dev-setup' : '/api/stripe/setup')
  fetch('/api/stripe/setup')
    .then(handleFetchResult)
    .then(function (json) {
      const { publishableKey, monthlyPrice, yearlyPrice } = json;

      const stripe = Stripe(publishableKey);
      createCheckoutSession(type == 'yearly' ? yearlyPrice : monthlyPrice, count).then(function (
        data,
      ) {
        stripe
          .redirectToCheckout({
            sessionId: data.sessionId,
          })
          .then(handleResult);
      });
    });
};

export { stripeDoPurchase };
