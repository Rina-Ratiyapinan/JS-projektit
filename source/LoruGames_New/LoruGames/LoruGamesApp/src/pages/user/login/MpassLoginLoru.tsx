import React from 'react';
import { connect } from 'umi';

import { ConnectState } from '@/models/connect';

import type { Dispatch } from 'umi';
interface LoginProps {
  dispatch: Dispatch;
  userLogin: StateType;
  submitting?: boolean;
  auth: any;
}
const MpassLoginLoru: React.FC<LoginProps> = (props) => {
  const mpasslogin = () => {
    window.location.href = '/api/auth/mpass';
  };

  return (
    <div style={{
      background: '#fff',
      borderRadius: 7,
      display: 'flex',
      justifyContent: 'center',
      height: 40,
      width: 180,
      border: 'black 1px solid'

    }}>
      <img
        onClick={mpasslogin}
        src="/icons/mpass-logo.svg"
        style={{ cursor: 'pointer', width: '80%', }}
      />
    </div>
  )
};

export default connect(({ login, loading }: ConnectState) => ({
  userLogin: login,
  submitting: loading.effects['login/login'],
}))(MpassLoginLoru);
