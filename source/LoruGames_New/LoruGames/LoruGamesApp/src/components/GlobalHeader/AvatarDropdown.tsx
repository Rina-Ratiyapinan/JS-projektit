import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import { Avatar, Dropdown, Spin } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { connect, history } from 'umi';

import { LogoutOutlined, SettingOutlined, UserOutlined } from '@ant-design/icons';
import { googleLogout } from '@react-oauth/google';

import styles from './index.less';

import type { ConnectProps } from 'umi';
export interface GlobalHeaderRightProps extends Partial<ConnectProps> {
  currentUser?: CurrentUser;
  menu?: boolean;
  hideName?: boolean;
}

const AvatarDropdown: React.FunctionComponent<GlobalHeaderRightProps> = (props) => {
  const { hideName } = props;
  const logout = () => {
    const { dispatch } = props;

    if (dispatch) {
      dispatch({
        type: 'login/logout',
      });
    }
    googleLogout();
    return;
  };

  const {
    currentUser = {
      avatar: '',
      name: '',
    },
    menu,
  } = props;
  const { t } = useTranslation();

  // Create a simple dropdown menu with div elements instead of Menu
  const dropdownMenu = (
    <div
      style={{
        backgroundColor: 'white',
        border: '1px solid #d9d9d9',
        borderRadius: '6px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        padding: '4px 0',
      }}
    >
      {menu && (
        <>
          <div
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
            onClick={() => history.push('/account/center')}
          >
            <UserOutlined />
            {t('menu.account')}
          </div>
          <div
            style={{
              padding: '8px 16px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
            onClick={() => history.push('/account/settings')}
          >
            <SettingOutlined />
            {t('menu.account.settings')}
          </div>
          <div
            style={{
              height: '1px',
              backgroundColor: '#f0f0f0',
              margin: '4px 0',
            }}
          />
        </>
      )}
      <div
        style={{
          padding: '8px 16px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        onClick={logout}
      >
        <LogoutOutlined />
        {t('menu.account.logout')}
      </div>
    </div>
  );

  return currentUser && currentUser.name ? (
    <Dropdown overlay={dropdownMenu} trigger={['hover']} placement="bottomRight">
      <span
        className={`${styles.action} ${styles.account}`}
        style={{
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: hideName ? '0' : '8px',
          minWidth: hideName ? 'auto' : 'auto',
          justifyContent: hideName ? 'center' : 'flex-start',
          backgroundColor: hideName ? 'transparent' : 'transparent',
          borderRadius: '0',
          padding: '0',
          transition: 'all 0.2s ease',
        }}
      >
        {!hideName && <span className={styles.name}>{currentUser.name}</span>}
        <Avatar
          size={hideName ? 28 : 'small'}
          className={styles.avatar}
          src={currentUser.avatar}
          alt="avatar"
        />
      </span>
    </Dropdown>
  ) : (
    <span className={`${styles.action} ${styles.account}`}>
      <Spin
        size="small"
        style={{
          marginLeft: 8,
          marginRight: 8,
        }}
      />
    </span>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(AvatarDropdown);
