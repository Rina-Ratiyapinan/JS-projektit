import {
  clearAllNonEssentialCookies,
  COOKIE_CONSENT_KEY,
  setCookieConsent,
} from '@/utils/cookieConsent';
import { Button, Modal } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const CookieModal = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    // Show modal only if cookies haven't been accepted or declined
    const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consentStatus === null) {
      setIsModalOpen(true);
    }
  }, []);

  const handleAccept = () => {
    setCookieConsent(true);
    setIsModalOpen(false);
  };

  const handleDecline = () => {
    setCookieConsent(false);
    clearAllNonEssentialCookies();
    setIsModalOpen(false);
  };

  const handleSettings = () => {
    // In the future, this could open a settings modal for granular cookie control
    window.open('/privacy-policy', '_blank');
  };

  // Don't render if consent has already been given or declined
  const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
  if (consentStatus !== null) {
    return null;
  }

  return (
    <Modal
      title={
        <div style={{ textAlign: 'center', fontSize: '18px', fontWeight: 'bold' }}>
          🍪 {t('landing.cookieNotice', 'Cookie Notice')}
        </div>
      }
      open={isModalOpen}
      footer={[
        <Button key="settings" onClick={handleSettings} size="small">
          {t('common.settings', 'Settings')}
        </Button>,
        <Button key="decline" onClick={handleDecline} size="large">
          {t('common.decline', 'Decline')}
        </Button>,
        <Button key="accept" type="primary" onClick={handleAccept} size="large">
          {t('common.accept', 'Accept All')}
        </Button>,
      ]}
      closable={false}
      maskClosable={false}
      centered
      width={600}
      destroyOnClose
    >
      <div style={{ marginBottom: 16, lineHeight: '1.6' }}>
        <p style={{ fontSize: '16px', marginBottom: '12px' }}>
          {t(
            'landing.weUseCookies',
            'We use cookies to improve your experience and analyze usage.',
          )}
        </p>
        <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
          {t(
            'landing.cookieDescription',
            'Essential cookies are required for the website to function. Analytics cookies help us understand how you use our site and improve our services. You can decline analytics cookies without affecting core functionality.',
          )}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '14px' }}>📄</span>
          <a
            href={t('landing.privacyLink', '/privacy-policy')}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#1890ff', textDecoration: 'underline' }}
          >
            {t('landing.privacyPolicy', 'Privacy Policy & Cookie Details')}
          </a>
        </div>
      </div>
    </Modal>
  );
};

export default CookieModal;
