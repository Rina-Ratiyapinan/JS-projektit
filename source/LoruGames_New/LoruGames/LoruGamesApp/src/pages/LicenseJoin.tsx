import { Button, message, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import type { ConnectProps} from 'umi';
import { connect, history, useParams, useRouteData } from 'umi';

import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import request from '@/utils/request';
import { useTranslation } from 'react-i18next';

interface SecurityLayoutProps extends ConnectProps {
  loading?: boolean;
  currentUser?: CurrentUser;
}

// TODO finish providing typization for the component

// const AuthComponent: React.FC<AuthComponentProps> = ({
const GroupsJoin: React.FC<SecurityLayoutProps> = ({ currentUser, dispatch }) => {
  const match = useRouteData();
  const params = useParams();
  const [info, setInfo] = useState<{
    seatsAvailable: number;
    seatsTotal: number;
    status: string;
  }>();
  const { t } = useTranslation();

  useEffect(() => {
    request.get(`/api/license/${params.page}/info`).then((r) => {
      if (r.status === 404) {
        history.push('/portal/404');
      } else {
        setInfo(r);
        //console.log('licensejoinissa: ', r, match, params);
      }
    });
  }, []);

  const Accept: () => void = () => {
    request.post(`/api/license/${params.page}/join`).then((r) => {
      r === 'Created'
        ? (() => {
            message.success(t('components.lorug.license.activate-success'));
            if (currentUser !== undefined && dispatch) {
              dispatch({
                type: 'user/fetchCurrent',
              });
            }
            history.push('/portal/exercise-browser');
          })()
        : (() => {
            message.info(t('components.lorug.license.activate-message-long'));
            history.push('/portal/exercise-browser');
          })();
    });
  };

  return (
    <div style={{ paddingTop: '20vh', paddingLeft: 16, paddingRight: 16, textAlign: 'center' }}>
      {info?.status !== 'Taken' ? (
        <>
          <Typography.Title level={2}>
            {t('components.lorug.license.activate-prompt')}
          </Typography.Title>
          <Typography.Title>
            {t('components.lorug.license.userCount')} {info?.seatsAvailable}/{info?.seatsTotal}
          </Typography.Title>
          {info?.seatsAvailable > 0 ? (
            <Button type="primary" style={{ margin: 24, height: 60 }} onClick={Accept}>
              <Typography.Text strong style={{ color: '#fff', fontSize: 'x-large' }}>
                {t('components.lorug.license.activate')}
              </Typography.Text>
            </Button>
          ) : (
            <Typography.Title>{t('components.lorug.license.capacity')}</Typography.Title>
          )}
        </>
      ) : (
        <Typography.Title>{t('components.lorug.license.activate-message')}</Typography.Title>
      )}
    </div>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(GroupsJoin);
