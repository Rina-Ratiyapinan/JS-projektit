/** @jsx jsx */
import './style.less';

import React, { useState } from 'react';
import { connect } from 'umi';

/** @jsxRuntime classic */
import { jsx } from '@emotion/react';
import { GoogleLogin } from '@react-oauth/google';

import type { Dispatch } from 'umi';

import { useCookieConsent } from '@/hooks/useCookieConsent';
import type { ConnectState } from '@/models/connect';
import { COOKIE_CONSENT_KEY } from '@/utils/cookieConsent';

interface LoginProps {
  dispatch: Dispatch;
  userLogin: any;
  submitting?: boolean;
  auth: any;
}

const GoogleLoginLoru: React.FC<LoginProps> = (props) => {
  const [type] = useState<string>('social');
  const { hasConsent, isLoading } = useCookieConsent();

  const onGoogleSignInSuccess = (res: any) => {
    const { dispatch } = props;
    dispatch({
      type: 'login/googleLogin',
      payload: { type, tokenId: res.credential },
    });
  };

  // Check if user has given consent for cookies
  const consentStatus = localStorage.getItem(COOKIE_CONSENT_KEY);
  const shouldShowGoogleLogin = hasConsent && consentStatus === 'true' && !isLoading;

  if (!shouldShowGoogleLogin) {
    return (
      <div style={{ paddingTop: '5vh', textAlign: 'center' }}>
        <div style={{ padding: '20px', color: '#666' }}>
          Please accept cookies to enable Google Sign-In
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '5vh', textAlign: 'center' }}>
      <GoogleLogin
        theme="outline"
        logo_alignment="center"
        text="signin_with"
        onSuccess={(credentialResponse) => onGoogleSignInSuccess(credentialResponse)}
        onError={() => console.log('google failed')}
      />
    </div>
  );
};
export default connect(({ login, loading }: ConnectState) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(GoogleLoginLoru);
