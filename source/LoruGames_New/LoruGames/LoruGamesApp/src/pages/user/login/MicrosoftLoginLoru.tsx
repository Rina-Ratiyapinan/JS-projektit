/** @jsxRuntime classic */

import './style.less';

import React from 'react';
import { connect } from 'umi';

import type { Dispatch, StateType } from 'umi';
import type { ConnectState } from '@/models/connect';
interface LoginProps {
  dispatch: Dispatch;
  userLogin: StateType;
  submitting?: boolean;
  auth: string;
}

const MicrosoftLoginLoru: React.FC<LoginProps> = () => {
  const microsoftlogin = () => {
    window.location.href = '/api/auth/microsoft';
  };

  return (
    <img
      width={180}

      src="/icons/ms-symbollockup_signin_light.svg"
      onClick={microsoftlogin}
      style={{ cursor: 'pointer' }}
    />
  );
};
export default connect(({ login, loading }: ConnectState) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(MicrosoftLoginLoru);
