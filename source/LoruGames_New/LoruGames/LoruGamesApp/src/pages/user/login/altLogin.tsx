import type { ConnectState } from '@/models/connect';
import type { StateType } from '@/models/login';
import type { LoginParamsType } from '@/services/login';
import { Alert, Button, Checkbox, Form, Input } from 'antd';
import React, { useState } from 'react';
import type { Dispatch } from 'umi';
import { connect } from 'umi';
//import { GoogleLogin } from 'react-google-login';
import LoginForm from './components/Login';

import styles from './style.less';

const { Tab, UserName, Password, Mobile, Captcha, Submit } = LoginForm;
interface LoginProps {
  dispatch: Dispatch;
  userLogin: StateType;
  submitting?: boolean;
}

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => (
  <Alert
    style={{
      marginBottom: 24,
    }}
    message={content}
    type="error"
    showIcon
  />
);

const Login: React.FC<LoginProps> = (props) => {
  const { userLogin = {}, submitting } = props;
  const { status, type: loginType } = userLogin;
  const [autoLogin, setAutoLogin] = useState(true);
  const [type, setType] = useState<string>('account');
  const [displayRegisterView, setDisplayRegisterView] = useState<boolean>(false);

  /*const onGoogleSignInSuccess = (res) => {
    const { dispatch } = props;
    dispatch({
      type: 'login/googleLogin',
      payload: { type, googleTokenId: res.tokenId },
    });
  };*/
  window.document.body.style.backgroundColor = window.colors.light;

  const handleSubmit = (values: LoginParamsType) => {
    const { dispatch } = props;
    //console.log(values);

    if (displayRegisterView)
      dispatch({
        type: 'login/register',
        payload: { ...values, type },
      });
    else
      dispatch({
        type: 'login/login',
        payload: { ...values, type },
      });
  };
  return (
    <div className={styles.main}>
      <LoginForm activeKey={type} onTabChange={setType} onSubmit={handleSubmit}>
        <Tab key="account" tab="Kirjaudu Salasanalla">
          {displayRegisterView ? (
            <>
              <Form.Item
                name="fullName"
                rules={[
                  {
                    type: 'string',
                    message: 'The input is not valid Full Name!',
                  },
                  {
                    required: true,
                    message: 'Please enter your Full Name',
                  },
                ]}
              >
                <Input size="large" placeholder="Kokonimi" />
              </Form.Item>
              <Form.Item
                name="email"
                rules={[
                  {
                    type: 'email',
                    message: 'The input is not valid E-mail!',
                  },
                  {
                    required: true,
                    message: 'Please input your E-mail!',
                  },
                ]}
              >
                <Input size="large" placeholder="Sähköposti" />
              </Form.Item>
              <Form.Item
                name="password"
                rules={[
                  {
                    required: true,
                    message: 'Please input your password!',
                  },
                ]}
                hasFeedback
              >
                <Input.Password size="large" placeholder="Password" />
              </Form.Item>
              <Form.Item
                name="confirm"
                dependencies={['password']}
                hasFeedback
                rules={[
                  {
                    required: true,
                    message: 'Please confirm your password!',
                  },
                  ({ getFieldValue }) => ({
                    validator(rule, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject('The two passwords that you entered do not match!');
                    },
                  }),
                ]}
              >
                <Input.Password size="large" placeholder="Confirm Password" />
              </Form.Item>

              <Submit loading={submitting}>Rekisteröi Tili</Submit>
              <div className={styles.other}>
                <Button
                  type="link"
                  className={styles.register}
                  onClick={() => {
                    setDisplayRegisterView(false);
                  }}
                >
                  Kirjaudu Sisään
                </Button>
              </div>
            </>
          ) : (
            <>
              {status === 'error' && loginType === 'account' && !submitting && (
                <LoginMessage content="Väärä tili tai salasana" />
              )}
              <UserName
                name="email"
                placeholder="Sähköposti"
                rules={[
                  {
                    required: true,
                    message: 'Täytä käyttäjänimesi',
                  },
                ]}
              />
              <Password
                name="password"
                placeholder="Salasana"
                rules={[
                  {
                    required: true,
                    message: 'Syötä salasanasi',
                  },
                ]}
              />
              <div>
                <Checkbox checked={autoLogin} onChange={(e) => setAutoLogin(e.target.checked)}>
                  Automaattinen kirjautuminen
                </Checkbox>
                <a
                  style={{
                    float: 'right',
                  }}
                >
                  Unohtunut salasana
                </a>
              </div>
              <Submit loading={submitting}>Kirjaudu Sisään</Submit>
              <div className={styles.other}>
                <Button
                  type="link"
                  className={styles.register}
                  onClick={() => setDisplayRegisterView(true)}
                >
                  Rekisteröi tili
                </Button>
              </div>
            </>
          )}
        </Tab>
        {/* <Tab key="social" tab="Kirjaudu Googlella">
          {status === 'error' && loginType === 'social' && !submitting && (
            <LoginMessage content="Väärä tili tai salasana" />
          )}
          <div style={{ textAlign: 'center', marginTop: 64 }}>
            <GoogleLogin
              clientId="706564791805-pa4993bclfu6cn8qt667l5hhdkfi86ev.apps.googleusercontent.com"
              buttonText="Kirjaudu Googlella"
              onSuccess={onGoogleSignInSuccess}
              onFailure={(res) => console.log('err:', res)} // TODO better solution might be required
            />
          </div>
        </Tab> */}

        {/*
        <Tab key="mobile" tab="Kirjaudu Puhelimella">
        {status === 'error' && loginType === 'mobile' && !submitting && (
          <LoginMessage content="验证码错误" />
          )}
          <Mobile
          name="mobile"
          placeholder="手机号"
          rules={[
            {
              required: true,
              message: '请输入手机号！',
            },
              {
                pattern: /^1\d{10}$/,
                message: '手机号格式错误！',
              },
            ]}
          />
          <Captcha
            name="captcha"
            placeholder="Captcha"
            countDown={120}
            getCaptchaButtonText=""
            getCaptchaSecondText="秒"
            rules={[
              {
                required: true,
                message: '请输入验证码！',
              },
            ]}
          />
        </Tab> */}
      </LoginForm>
    </div>
  );
};

export default connect(({ login, loading }: ConnectState) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(Login);
