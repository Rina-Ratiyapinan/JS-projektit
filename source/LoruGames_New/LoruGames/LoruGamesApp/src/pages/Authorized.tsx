import { Outlet } from '@/.umi/exports';
import type { ConnectState, UserModelState } from '@/models/connect';
import Authorized from '@/utils/Authorized';
import { getRouteAuthority } from '@/utils/utils';
import React from 'react';
import type { ConnectProps} from 'umi';
import { connect, Navigate } from 'umi';

interface AuthComponentProps extends ConnectProps {
  user: UserModelState;
  children: any;
  route: object;
  location: object;
}

const AuthComponent: React.FunctionComponent<AuthComponentProps> = ({
  children,
  route = {
    routes: [],
  },
  location = {
    pathname: '',
  },
  user,
}) => {
  const { currentUser } = user;
  const { routes = [] } = route;
  const isLogin = currentUser && currentUser.name;
  //console.log('Authorized.tsx: ', currentUser, routes, isLogin);
  return (
    <Authorized
      authority={getRouteAuthority(location.pathname, routes) || ''}
      noMatch={isLogin ? <Navigate to="/exception/403" /> : <Navigate to="/user/login" />}
    >
      <Outlet />
    </Authorized>
  );
};

export default connect(({ user }: ConnectState) => ({
  user,
}))(AuthComponent);
