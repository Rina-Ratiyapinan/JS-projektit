import { Button, Result } from 'antd';
import React, { useEffect, useState } from 'react';
import { history, Link } from 'umi';

export default () => {
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get('session_id');
  const result = urlParams.get('result'); // 'success' | 'failed'
  if (result === 'error') return <Result status="info" title="Payment was canceled" />;
  const [licenseId, setLicenseId] = useState(null);
  const [customerId, setCustomerId] = useState(null);
  const link = `/portal/${licenseId}/join`;
  const fullLink = `https://lorugames.com/portal/${licenseId}/join`;

  function openCustomerPortal() {
    history.push(`/portal/customer?customer_id=${customerId}`);
  }

  useEffect(() => {
    if (sessionId) {
      fetch('/api/stripe/checkout-session?sessionId=' + sessionId)
        .then(function (result) {
          return result.json();
        })
        .then(function ({ licenseId, customerId }) {
          setCustomerId(customerId);
          setLicenseId(licenseId);

          // console.log('session', session);
          // We store the customer ID here so that we can pass to the
          // server and redirect to customer portal. Note that, in practice
          // this ID should be stored in your database when you receive
          // the checkout.session.completed event. This demo does not have
          // a database, so this is the workaround. This is *not* secure.
          // You should use the Stripe Customer ID from the authenticated
          // user on the server.
          // let customerId = session.customer;
          // let success = session.payment_status === 'paid';
          // console.log('success', success);
          // console.log('customerId', customerId);

          // var sessionJSON = JSON.stringify(session, null, 2);
          // console.log('sessionJSON', sessionJSON);
          // document.querySelector('pre').textContent = sessionJSON;
        })
        .catch(function (err) {
          //console.log('Error when fetching Checkout session', err);
        });

      // In production, this should check CSRF, and not pass the customer ID.
      // the customer ID should be pulled from the authenticated user on the
      // server.
      // const manageBillingForm = document.querySelector('#manage-billing-form');
      // manageBillingForm.addEventListener('submit', function (e) {
      //   e.preventDefault();
      //   fetch('/customer-portal', {
      //     method: 'POST',
      //     headers: {
      //       'Content-Type': 'application/json',
      //     },
      //     body: JSON.stringify({
      //       customerId: customerId,
      //     }),
      //   })
      //     .then((response) => response.json())
      //     .then((data) => {
      //       window.location.href = data.url;
      //     })
      //     .catch((error) => {
      //       console.error('Error:', error);
      //     });
      // });
    }
  }, []);

  //   if (sessionId) {
  //     fetch('/checkout-session?sessionId=' + sessionId)
  //       .then(function (result) {
  //         return result.json();
  //       })
  //       .then(function (session) {
  //         // We store the customer ID here so that we can pass to the
  //         // server and redirect to customer portal. Note that, in practice
  //         // this ID should be stored in your database when you receive
  //         // the checkout.session.completed event. This demo does not have
  //         // a database, so this is the workaround. This is *not* secure.
  //         // You should use the Stripe Customer ID from the authenticated
  //         // user on the server.
  //         customerId = session.customer;

  //         var sessionJSON = JSON.stringify(session, null, 2);
  //         document.querySelector('pre').textContent = sessionJSON;
  //       })
  //       .catch(function (err) {
  //         console.log('Error when fetching Checkout session', err);
  //       });

  //     // In production, this should check CSRF, and not pass the customer ID.
  //     // the customer ID should be pulled from the authenticated user on the
  //     // server.
  //     const manageBillingForm = document.querySelector('#manage-billing-form');
  //     manageBillingForm?.addEventListener('submit', function (e) {
  //       e.preventDefault();
  //       fetch('/customer-portal', {
  //         method: 'POST',
  //         headers: {
  //           'Content-Type': 'application/json',
  //         },
  //         body: JSON.stringify({
  //           customerId: customerId,
  //         }),
  //       })
  //         .then((response) => response.json())
  //         .then((data) => {
  //           window.location.href = data.url;
  //         })
  //         .catch((error) => {
  //           console.error('Error:', error);
  //         });
  //     });
  //   }

  return (
    <>
      <Result
        status="success"
        title="You Have Successfully Purchased A License"
        subTitle={
          <p>
            Thank you for your purchase! Please check your email for instructions. If you need any
            help, feel free to contact us at{' '}
            <a href="mailto:miika@lorugames.com">miika@lorugames.com</a>
          </p>
        }
        extra={[
          licenseId && [
            <Link to={link}>Open License activation window,</Link>,
            <p> to enable it.</p>,
            <p>OR</p>,
            <Button type="primary" onClick={() => navigator.clipboard.writeText(fullLink)}>
              Copy Activation Link To Clipboard
            </Button>,
            <Button type="ghost" onClick={openCustomerPortal}>
              Manage Subscription
            </Button>,
            <Button
              type="ghost"
              onClick={() => (location.href = '/portal/groups-management?action=show-plan-window')}
            >
              Buy Again
            </Button>,
          ],
          // <Button key="buy">Buy Again</Button>,
        ]}
      />
    </>
  );
};
