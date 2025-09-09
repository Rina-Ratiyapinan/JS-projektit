import { useCookieConsent } from '@/hooks/useCookieConsent';
import { reopenCookieModal } from '@/utils/cookieConsent';
import { Button, Col, Row, Tabs, Typography } from 'antd';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const StripePricingTable = () => {
  const { hasConsent, isLoading } = useCookieConsent();

  useEffect(() => {
    if (!hasConsent) return;

    const script = document.createElement('script');
    script.src = 'https://js.stripe.com/v3/pricing-table.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Only remove if it exists
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, [hasConsent]);

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <Typography.Text>Loading...</Typography.Text>
      </div>
    );
  }

  if (!hasConsent) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', position: 'relative', zIndex: 10 }}>
        <Button
          type="primary"
          size="large"
          onClick={() => reopenCookieModal()}
          style={{
            marginBottom: '10px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 2px 8px rgba(24, 144, 255, 0.3)',
            position: 'relative',
            zIndex: 10,
            pointerEvents: 'auto',
          }}
        >
          Please accept cookies to access our secure payment system.
        </Button>
      </div>
    );
  }

  return React.createElement('stripe-pricing-table', {
    'pricing-table-id': 'prctbl_1N5rG2C6lYzdqY9NXMNtTOnY',
    'publishable-key':
      'pk_live_51HbiKMC6lYzdqY9Nl6WPEZ5e28Ck75EQ3GDDnqOLCaHSUSd3KkHB0tNzNYdJDE6ELJsByLjQJdlMZwbMNWyha57r00vlEr2vlG',
  });
};
const getUserLanguage = () => {
  return localStorage.getItem('currentLang');
};

const LoruShop = () => {
  const { t } = useTranslation();

  const items = [
    {
      key: '1',
      label: t('shop.finland.tab'),
      children: (
        <div>
          <Typography.Paragraph>
            <Typography.Title level={4} style={{ textAlign: 'center' }}>
              {t('shop.finland.title')}
            </Typography.Title>
            <ol>
              <li>
                {t('shop.finland.step1')}
                {'  '}
                <br />
                <Button href="https://kouluvayla.storia.fi/" target="_blank">
                  Kouluväylä
                </Button>
              </li>
              <li>{t('shop.finland.step2')}</li>
              <li>{t('shop.finland.step3')}</li>
              <li>{t('shop.finland.step4')}</li>
            </ol>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <img
                src="/assets/Kouluvayla2.png"
                alt={t('shop.finland.imageAlt')}
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  border: '1px solid #000',
                  borderRadius: '10px',
                }}
              />
            </div>
          </Typography.Paragraph>
          <br />
          <Typography.Title level={4} style={{ textAlign: 'center' }}>
            {t('shop.finland.homeschoolText')}
          </Typography.Title>
        </div>
      ),
    },
    {
      key: '2',
      label: t('shop.global.tab'),
      children: (
        <div>
          <StripePricingTable />
        </div>
      ),
    },
  ];

  return (
    <div
      style={{
        width: '100%',
        background: 'white',
        justifyContent: 'center',
      }}
    >
      <Row justify="center" align="middle">
        <Col xs={24} xl={16}>
          <Typography.Title level={1} style={{ textAlign: 'center' }}>
            {t('shop.title')}
          </Typography.Title>
        </Col>
      </Row>
      <Row justify="center" align="middle">
        <Col xs={24} xl={16}>
          <Tabs
            defaultActiveKey={getUserLanguage() === 'fi' ? '1' : '2'}
            centered
            items={items}
            tabBarStyle={{
              fontSize: '18px', // Adjust the font size for the tab labels
              fontWeight: 'bold', // Optional: Make the labels bold
            }}
          />
        </Col>
      </Row>
    </div>
  );
};

export default LoruShop;
