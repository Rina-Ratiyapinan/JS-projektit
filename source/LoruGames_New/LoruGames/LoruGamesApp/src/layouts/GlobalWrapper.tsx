import './fonts.css';

import { ConfigProvider, Spin } from 'antd';
import { AuthProvider } from 'oidc-react';
import React, { useEffect, useState } from 'react';
import { history, Outlet, useModel } from 'umi';

import CookieModal from '@/components/CookieModal';
import SlackFeedbackButton from '@/components/SlackFeedbackButton';
import { useCookieConsent } from '@/hooks/useCookieConsent';
import {
  COOKIE_CONSENT_KEY,
  getCookieConsent,
  initializeCookieConsent,
} from '@/utils/cookieConsent';
import { GoogleOAuthProvider } from '@react-oauth/google';

// i18n from '../utils/i18n';
// i18n(window.navigator.language.split('-')[0]); //fi-FI -> fi
//console.log('globalwrapper: ', window.navigator.language.split('-')[0]);

export const PayModalContext = React.createContext<any>(null);
export const AuthContext = React.createContext<any>(null);

// Consent-aware Google OAuth wrapper
const ConsentAwareGoogleOAuthProvider: React.FC<{
  children: React.ReactNode;
  clientId?: string;
}> = ({ children, clientId }) => {
  const { hasConsent, isLoading } = useCookieConsent();

  // Always render GoogleOAuthProvider to prevent context errors
  // but only with a valid clientId when consent is given
  const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);

  // Determine if we should provide a real clientId or a dummy one
  const shouldEnableOAuth = hasConsent && consentStatus === 'true' && !isLoading;

  // Use a properly formatted dummy client ID to prevent errors
  const providerClientId =
    shouldEnableOAuth && clientId
      ? clientId
      : '000000000000-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com';

  return <GoogleOAuthProvider clientId={providerClientId}>{children}</GoogleOAuthProvider>;
};

const Layout: React.FC = () => {
  const [payModalVisible, setPayModalVisible] = useState(false);
  const { initialState, loading, refresh, setInitialState } = useModel('@@initialState');
  const [authProvider, setAuthProvider] = useState('google');
  const [slackBtnEnabled, setSlackBtnEnabled] = useState(true);
  const [token, setToken] = useState();

  const initializeMatomo = () => {
    // Only initialize if consent checking allows it
    const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consentStatus === 'false') {
      return; // User explicitly declined
    }

    // Initialize Matomo with consent management
    const _paq = (window._paq = window._paq || []);

    // Check if user has already given consent
    const hasConsent = getCookieConsent();

    if (hasConsent) {
      // User has already consented, enable tracking
      _paq.push(['rememberConsentGiven']);
      _paq.push(['setConsentGiven']);
    } else {
      // User hasn't consented yet, require consent
      _paq.push(['requireConsent']);
    }

    /* tracker methods like "setCustomDimension" should be called before "trackPageView" */
    _paq.push(['trackPageView']);
    _paq.push(['enableLinkTracking']);

    // Initialize Matomo script
    (function () {
      const u = '//matomo.lorugames.com/';
      _paq.push(['setTrackerUrl', u + 'matomo.php']);
      _paq.push(['setSiteId', '1']);
      const d = document,
        g = d.createElement('script'),
        s = d.getElementsByTagName('script')[0];
      g.async = true;
      g.src = u + 'matomo.js';
      if (s.parentNode) {
        s.parentNode.insertBefore(g, s);
      }
    })();
  };

  useEffect(() => {
    // Initialize cookie consent management first
    initializeCookieConsent();

    // Delay Matomo initialization to allow consent modal to appear first
    setTimeout(() => {
      const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (consentStatus === null || consentStatus === 'true') {
        initializeMatomo();
      }
    }, 100);

    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    switch (action) {
      case 'show-plan-window':
        setPayModalVisible(true);
        break;
      default:
        break;
    }

    const urlToken = urlParams.get('token');

    if (urlToken) {
      localStorage.setItem('loru-jwt', urlToken ?? null);
      history.push('/games');
    }
  }, []);

  //TODO ENV VARIABLES
  // prod 706564791805-pa4993bclfu6cn8qt667l5hhdkfi86ev.apps.googleusercontent.com
  // test 706564791805-upp7p5llolv4ooonkbnl3lhip9sj83mn.apps.googleusercontent.com

  const googleClientId =
    REACT_APP_ENV === 'dev'
      ? '311263690082-99sjbeiorn7i3lah860rgj55qick4cfd.apps.googleusercontent.com'
      : REACT_APP_ENV === 'stg'
        ? '311263690082-99sjbeiorn7i3lah860rgj55qick4cfd.apps.googleusercontent.com'
        : REACT_APP_ENV === 'prod'
          ? '706564791805-pa4993bclfu6cn8qt667l5hhdkfi86ev.apps.googleusercontent.com'
          : undefined;

  const mpassIdConfig = {
    authority: 'https://mpass-proxy-test.csc.fi/',
    clientId: '4da68af1-6b67-4854-9e4a-eadb8c0a0040',
    redirectUri: 'http://localhost:8000/user/callback',
    scope: 'openid email',
    responseType: 'code',
  };

  const microsoftIdConfig = {
    authority: 'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/',
    clientId: '00ba5b3b-a8af-41ca-8de1-5aea0e98e42a',
    redirectUri: 'http://localhost:8000/',
    scope: 'user.read',
    responseType: 'code',
    metadata: {
      issuer: 'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/v2.0',
      authorization_endpoint:
        'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/oauth2/v2.0/authorize',
      token_endpoint:
        'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/oauth2/v2.0/token',
      jwks_uri:
        'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/discovery/v2.0/keys',
    },
  };

  const auth = {
    authProvider,
    setAuthProvider,
  };

  const slackBtn = {
    slackBtnEnabled,
    setSlackBtnEnabled,
  };

  if (loading) {
    return <Spin />;
  }

  return (
    <>
      <ConfigProvider
        theme={{
          token: {
            fontFamily: 'Fredoka One',
          },
        }}
      >
        <ConsentAwareGoogleOAuthProvider clientId={googleClientId}>
          <AuthContext.Provider value={{ ...auth, ...slackBtn }}>
            {authProvider === 'google' ? (
              <>
                <PayModalContext.Provider value={{ payModalVisible, setPayModalVisible }}>
                  <Outlet />
                </PayModalContext.Provider>
                <SlackFeedbackButton visible={slackBtn.slackBtnEnabled} />
              </>
            ) : authProvider === 'mpassid' ? (
              <>
                <div>MPASSS</div>
                <AuthProvider {...mpassIdConfig}>
                  <PayModalContext.Provider value={{ payModalVisible, setPayModalVisible }}>
                    <Outlet />
                  </PayModalContext.Provider>
                  <SlackFeedbackButton visible={slackBtn.slackBtnEnabled} />
                </AuthProvider>
              </>
            ) : authProvider === 'microsoft' ? (
              <AuthProvider {...microsoftIdConfig}>
                <PayModalContext.Provider value={{ payModalVisible, setPayModalVisible }}>
                  <Outlet />
                </PayModalContext.Provider>
                <SlackFeedbackButton visible={slackBtn.slackBtnEnabled} />
              </AuthProvider>
            ) : (
              'Missing auth provider'
            )}
          </AuthContext.Provider>
        </ConsentAwareGoogleOAuthProvider>
        <CookieModal />
      </ConfigProvider>
    </>
  );
};

export default Layout;
