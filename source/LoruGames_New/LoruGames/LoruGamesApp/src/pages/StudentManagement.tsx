import React, { useEffect, useState } from 'react';
import { Card, Button, Space, Table, Avatar, Popconfirm } from 'antd';
import { history } from 'umi';
import request from '@/utils/request';

const DomainUserView = () => {
  const [userData, setUserData] = useState<{ users?: any }>({});

  useEffect(() => {
    request.get('/api/users/domain-users').then((data) => {
      setUserData(data);
    });
  }, []);

  const removeUser = (id: string) => {
    return request.delete(`/api/users/user?userId=${id}`).then((res) => {
      if (res === 'OK') {
        userData.users = userData?.users.filter((u) => u.id !== id) || [];
        setUserData({ ...userData });
      }
    });
  };

  const columns = [
    {
      title: '',
      dataIndex: 'avatar',
      render: (data: string) => <Avatar src={data} />,
    },
    {
      title: 'Nimi',
      dataIndex: 'fullName',
      key: 'name',
    },
    {
      title: 'Sähköpostiosoite',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Käyttäjän tyyppi',
      dataIndex: 'currentAuthority',
      key: 'type',
    },
    {
      title: '',
      dataIndex: 'id',
      render: (id: string) => (
        <>
          <Popconfirm
            title="Haluatko varmasti poistaa käyttäjän tilin:"
            description={userData.users.find((u) => u.id == id).name}
            onConfirm={() => removeUser(id)}
            onCancel={() => console.log('cancel')}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Poista</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      {userData?.users ? (
        <Table
          dataSource={userData.users}
          columns={columns}
          locale={window.locales.table}
          pagination={false}
        />
      ) : null}
    </>
  );
};

export default (): React.ReactNode => {
  if (!window.dpaAccepted()) {
    history.replace('/DPA');
    return null;
  }

  return (
    <>
      <Space direction="vertical" style={{ width: '100%' }}>
        <Card title="Students">
          {window.user.domain ? (
            <DomainUserView />
          ) : (
            <strong>Registrated email missing domain assosiation data</strong>
          )}
        </Card>
      </Space>
    </>
  );
};
