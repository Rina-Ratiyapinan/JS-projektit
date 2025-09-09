//TODO: clean unused code

import './style.less';

import { Space, Typography } from 'antd';
import { t } from 'i18next';
import React, { useContext, useEffect, useState } from 'react';
import { connect, useIntl } from 'umi';

/** @jsx jsx */
import AnonymousCodeJoin from '@/components/AnonymousCodeJoin';
import { AuthContext } from '@/layouts/GlobalWrapper';
import MpassLoginLoru from '@/pages/user/login/MpassLoginLoru';
/** @jsxRuntime classic */
import { jsx } from '@emotion/react';

import GoogleLoginLoru from './GoogleLoginLoru';
import MicrosoftLoginLoru from './MicrosoftLoginLoru';

jsx;

import type { ConnectState } from '@/models/connect';
const Login: React.FC = (props) => {
  const [autoLogin, setAutoLogin] = useState(true);
  const [type, setType] = useState<string>('social');
  const [displayRegisterView, setDisplayRegisterView] = useState<boolean>(false);
  const [logged, setLogged] = useState(false);

  const [contWithoutLogin, setContWithoutLogin] = useState(false);
  const translate = useIntl();
  const { setAuthProvider } = useContext(AuthContext);
  const [isEmbeddedBrowser, setIsEmbeddedBrowser] = useState(false);

  useEffect(() => {
    const userAgent = navigator.userAgent;
    // Example: Check for Facebook in-app browser
    if (userAgent.includes('FBIA') || userAgent.includes('FBAN')) {
      setIsEmbeddedBrowser(true);
    }
    // Add more checks for other embedded browsers as needed
  }, []);

  // Iterate through each parameter and log its key-value pair

  const updateAuthState = (auth) => {
    setAuthProvider(auth);
    setLogged(true);
  };

  const queryString = new URLSearchParams(window.location.search);
  const failed = queryString.get('failed');
  const [fields, setFields] = useState([{ name: ['code'], value: '' }]);
  const showMpassTest = queryString.get('_mpasstest') === 'true';

  return (
    <div
      style={{
        paddingTop: '1vh',
        textAlign: 'center',
      }}
    >
      <div>
        {isEmbeddedBrowser ? (
          <div style={{ padding: '5vh', textAlign: 'center' }}>
            <Typography.Title level={3}>
              {t('component.lorug.login.native-browser-not-allowed')}
            </Typography.Title>
          </div>
        ) : (
          <Space direction="vertical" size="large" align="center">
            <p> {failed ? 'LOGIN FAILED try again' : null}</p>
            <>
              {!logged ? (
                <>
                  <GoogleLoginLoru auth={updateAuthState} />
                  <MicrosoftLoginLoru auth={updateAuthState} />
                  <MpassLoginLoru auth={updateAuthState} />
                  <AnonymousCodeJoin />
                </>
              ) : null}
            </>
          </Space>
        )}
      </div>
    </div>
  );
};

export default connect(({ login, loading }: ConnectState) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(Login);
