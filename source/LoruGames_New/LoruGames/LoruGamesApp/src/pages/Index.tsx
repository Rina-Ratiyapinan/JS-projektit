import type { ConnectState } from '@/models/connect';
import { Layout } from 'antd';
import React from 'react';
import { connect, history } from 'umi';

const { Header, Content, Footer } = Layout;

//TODO: is this page used at all? Delete?
const Index = ({ user }) => {
  //let hasVisitedBefore = localStorage.getItem('hasVisitedBefore');
  const { currentUser } = user;
  const isLogin = currentUser && currentUser.name;

  if (!isLogin) {
    // TODO miika palauta??? !hasVisitedBefore
    localStorage.setItem('hasVisitedBefore', 'true');
    history.push('/about');
    return <></>;
  } else {
    switch (location.hostname) {
      case 'loruplay.appspot.com':
        history.replace('/inprogress');
        break;
      case 'localhost':
        history.replace('/games');
        break;
      case '192.168.1.65':
        history.replace('/code');
        break;
      default:
        history.replace('/games');
        break;
    }
  }

  return <></>;
};

export default connect(({ user }: ConnectState) => ({
  user,
}))(Index);
