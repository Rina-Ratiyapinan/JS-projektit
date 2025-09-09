import './fonts.css';

import { ConfigProvider, Spin } from 'antd';
import { AuthProvider, AuthProviderProps } from 'oidc-react';
import React, { useEffect, useState } from 'react';
import { history, Outlet, useModel } from 'umi';

//import * as Sentry from '@sentry/react';
//import { Integrations } from '@sentry/tracing';
// import ReactGA from 'react-ga';
import SlackFeedbackButton from '@/components/SlackFeedbackButton';
import CookieModal from '@/components/CookieModal';
import { initializeCookieConsent, getCookieConsent, COOKIE_CONSENT_KEY } from '@/utils/cookieConsent';
import { useCookieConsent } from '@/hooks/useCookieConsent';
//import { jsx } from '@emotion/react';
//jsx;
import { GoogleOAuthProvider } from '@react-oauth/google';

// import i18n from '../utils/i18n';
// i18n(window.navigator.language.split('-')[0]); //fi-FI -> fi
//console.log('globalwrapper: ', window.navigator.language.split('-')[0]);

export const PayModalContext = React.createContext();
export const AuthContext = React.createContext();

const Layout: React.FC = () => {
  const [payModalVisible, setPayModalVisible] = useState(false);
  const { initialState, loading, refresh, setInitialState } = useModel('@@initialState');
  const [authProvider, setAuthProvider] = useState('google');
  const [slackBtnEnabled, setSlackBtnEnabled] = useState(true);
  const [token, setToken] = useState();
  const { hasConsent, isLoading: consentLoading } = useCookieConsent();

  useEffect(() => {
    // Initialize cookie consent management
    initializeCookieConsent();
    
    // Only initialize Matomo if consent is given or no decision made yet
    const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consentStatus === null || consentStatus === 'true') {
      initializeMatomo();
    }
  }, []);

  const initializeMatomo = () => {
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

    return () => {};
  }, []);
  //TODO ENV VARIABNLES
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
  const mpassIdConfig: AuthProviderProps = {
    onSignIn: () => {},
    authority: 'https://mpass-proxy-test.csc.fi/',
    clientId: 'lorugames_85505fc195c0dfd01a1ec96f4e5cdcc42a526530',
    redirectUri: 'http://localhost:8000/user/login',
    responseType: 'code',
    scope: 'openid profile email',
    metadata: {
      issuer: 'https://mpass-proxy-test.csc.fi',
      authorization_endpoint: 'https://mpass-proxy-test.csc.fi/idp/profile/oidc/authorize',
      token_endpoint: 'https://mpass-proxy-test.csc.fi/idp/profile/oidc/token',
      jwks_uri: 'https://mpass-proxy-test.csc.fi/idp/profile/oidc/keyset',
    },
  };

  const microsoftIdConfig: AuthProviderProps = {
    onSignIn: () => {
      console.log('logged');
    },
    authority: 'https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/v2.0/',
    clientId: '84105d3f-2ce6-4fba-adac-6cd2406aea32',

    redirectUri: 'http://localhost:8000/user/login',
    responseType: 'code',
    scope: 'user.read',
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
  // https://login.microsoftonline.com/a5db688e-40b4-4d19-b451-cf42e3c0f52d/v2.0/.well-known/openid-configuration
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
        <GoogleOAuthProvider clientId={googleClientId}>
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
        </GoogleOAuthProvider>
        <CookieModal />
      </ConfigProvider>
    </>
  );
};

export default Layout;
