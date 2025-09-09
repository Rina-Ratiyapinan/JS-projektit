import { stringify } from 'querystring';
import React, { useEffect, useState } from 'react';
import { connect, Navigate, Outlet } from 'umi';

import { PageLoading } from '@ant-design/pro-layout';
import { jsx } from '@emotion/react';

import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import type { ConnectProps } from 'umi';
jsx;
interface SecurityLayoutProps extends ConnectProps {
  loading?: boolean;
  currentUser?: CurrentUser;
}

interface SecurityLayoutState {
  isReady: boolean;
}

const SecurityLayout: React.Component<SecurityLayoutProps, SecurityLayoutState> = (props) => {
  const [isReady, setIsReady] = useState(false);
  const { loading, currentUser } = props;
  useEffect(() => {
    setIsReady(true);
    const { dispatch } = props;
    if (
      props.currentUser !== {} &&
      // TEMP trying to avoid sending malformed jwt
      localStorage.getItem('loru-jwt')?.length > 10 &&
      dispatch
    ) {
      dispatch({
        type: 'user/fetchCurrent',
      });
    }
  }, [isReady]);

  // You can replace it to your authentication rule (such as check token exists)
  // 你可以把它替换成你自己的登录认证规则（比如判断 token 是否存在）
  const isLogin = currentUser && currentUser.name;
  const queryString = stringify({
    redirect: window.location.href,
  });

  if ((!isLogin && loading) || !isReady) {
    return <PageLoading />;
  }
  if (!isLogin && window.location.pathname !== '/user/login') {
    return <Navigate to={`/user/login?${queryString}`} replace={true} />;
  }
  //console.log('securitylayout props', props);

  return (
    <>
      <Outlet />
    </>
  );
};

export default connect(({ user, loading }: ConnectState) => ({
  currentUser: user.currentUser,
  loading: loading.models.user,
}))(SecurityLayout);
