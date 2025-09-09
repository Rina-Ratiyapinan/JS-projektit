import { Button, Result } from 'antd';
import React, { useEffect, useState } from 'react';
import { Link, useRouteMatch } from 'umi';

export default () => {
  const urlParams = new URLSearchParams(window.location.search);
  const customerId = urlParams.get('customer_id');

  function openCustomerPortal() {
    fetch('/api/stripe/customer-portal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        customerId: customerId,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        window.location.href = data.url;
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }

  useEffect(() => {
    if (customerId) {
      openCustomerPortal();
    }
  }, []);

  return customerId ? <>Loading...</> : <>URL malformed </>;
};
