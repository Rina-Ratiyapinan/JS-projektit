import type { GroupData } from '@/globalDataTypes';
import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import { Button, message, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { connect, history, useParams } from 'umi';

import request from '@/utils/request';

import type { ConnectProps } from 'umi';
interface SecurityLayoutProps extends ConnectProps {
  loading?: boolean;
  currentUser?: CurrentUser;
}

// TODO finish providing typization for the component

// const AuthComponent: React.FC<AuthComponentProps> = ({
const GroupsJoin: React.FC<SecurityLayoutProps> = ({ currentUser, dispatch }) => {
  const params = useParams();
  //console.log(params);
  const [group, setGroup] = useState<GroupData>();
  const { t } = useTranslation();

  useEffect(() => {
    request.get(`/api/groups/${params.page}/info`).then((r) => {
      if (r.status === 404) {
        history.push('/code');
      }
      setGroup(r);
    });
  }, []);

  const Accept: () => void = () => {
    request.post(`/api/groups/${params.page}/join`).then((r) => {
      r === 'Created'
        ? (() => {
            message.success(`${t('component.lorug.group-message.success')} ${group?.name}`, 1);

            // Set the joined group as active group using the correct API
            request.post('/api/users/setActiveGroup', { data: { groupId: group?.id } }).then(() => {
              if (currentUser !== undefined && dispatch) {
                // Add the new group to followingGroups if not already there
                const updatedFollowingGroups = currentUser.followingGroups || [];
                if (!updatedFollowingGroups.find((g) => g.id === group?.id)) {
                  updatedFollowingGroups.push({
                    id: group?.id,
                    name: group?.name,
                  });
                }

                dispatch({
                  type: 'user/saveCurrentUser',
                  payload: {
                    ...currentUser,
                    activeGroup: {
                      id: group?.id,
                      name: group?.name,
                    },
                    followingGroups: updatedFollowingGroups,
                  },
                });
              }
              window.fix.gamesPass = true;
              history.push('/games');
            });
          })()
        : (() => {
            message.info(t('component.lorug.group-message'), 1);
            history.push('/games');
          })();
    });
  };

  return (
    <div style={{ paddingTop: '20vh', paddingLeft: 16, paddingRight: 16, textAlign: 'center' }}>
      {/* <Input value={currentUser?.name} /> */}
      <Typography.Title style={{ color: '#e6fffb' }} level={2}>
        {t('component.lorug.group.joining')}
      </Typography.Title>
      <Typography.Title style={{ color: '#e6fffb' }}>{group?.name}</Typography.Title>
      <Button
        type="primary"
        style={{
          margin: 24,
          backgroundColor: '#ffec3d',
          color: '#002329',
          height: 60,
          borderWidth: 2,
          borderColor: '#002329',
          borderRadius: 5,
        }}
        onClick={Accept}
      >
        <Typography.Text strong style={{ color: '#00474f', fontSize: 'x-large' }}>
          {t('component.lorug.utils.yes')} !
        </Typography.Text>
      </Button>
      <Typography.Title style={{ color: '#e6fffb' }} level={4}>
        {t('component.lorug.group.privacy-info')}
      </Typography.Title>
    </div>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(GroupsJoin);
