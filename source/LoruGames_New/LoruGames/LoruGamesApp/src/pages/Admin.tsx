import { Avatar, Button, Card, Space, Table, Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { Link } from 'umi';

import AnonymizeForm from '@/components/Admin/AnonymizeForm';
import ControllerRoleCreation from '@/components/Admin/ControllerRoleCreation';

import LicenseCreationWindow from '@/components/Admin/LicenseCreationWindow';
import NewsManagement from '@/components/Admin/NewsManagement';
import request from '@/utils/request';
import GamesManagement from './GamesManagement';

const TeacherUserView = () => {
  const [userData, setUserData] = useState<{ users?: any }>({});

  useEffect(() => {
    request.get('/api/users/teachers').then((data) => {
      data.users?.forEach((u) => (u.groupCount = u.createdGroups.length));
      data.users?.forEach((u) => (u.createdExerciseCount = u.createdExcersises.length));
      setUserData(data);
      //console.log(data)
    });
  }, []);

  const columns = [
    {
      title: 'Paivitetty',
      dataIndex: 'updatedAt',
      key: 'updatedAt',
      defaultSortOrder: 'descend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt),
    },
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
      title: 'Ryhmien määrä',
      dataIndex: 'groupCount',
      key: 'groupCount',
      defaultSortOrder: 'descend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => a.groupCount - b.groupCount,
    },
    {
      title: 'Luotujen settien määrä',
      dataIndex: 'createdExerciseCount',
      key: 'createdExerciseCount',
      defaultSortOrder: 'descend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => a.createdExerciseCount - b.createdExerciseCount,
    },
    {
      title: 'Lisenssi aktivoitu',
      dataIndex: 'licenseActiveTime',
      key: 'licenseActiveTime',
      defaultSortOrder: 'descend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => new Date(a.licenseActiveTime) - new Date(b.licenseActiveTime),
    },
    {
      title: 'Lisenssi päättyy',
      dataIndex: 'licenseEndTime',
      key: 'licenseEndTime',
      defaultSortOrder: 'descend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => new Date(a.licenseEndTime) - new Date(b.licenseEndTime),
    },
  ];
  return (
    <div>
      Opettajien määrä: {userData.users?.length}
      {userData?.users ? (
        <Table
          dataSource={userData.users}
          columns={columns}
          locale={window.locales.table}
          pagination={{
            pageSize: 100,
            showSizeChanger: false,
            showQuickJumper: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} teachers`,
          }}
        />
      ) : null}
    </div>
  );
};

const Statistics = () => {
  const [skillCount, setSkillCount] = useState(0);
  const [oldUsersCount, setOldUsersCount] = useState<number | null>(null);
  const [loadingOldUsers, setLoadingOldUsers] = useState(false);

  const loadOldUsersCount = async () => {
    setLoadingOldUsers(true);
    try {
      const requestBody = { dryRun: true };
      console.log('Sending request with body:', requestBody);
      const response = await request.post('/api/admin/anonymize-old-users', {
        data: requestBody,
      });
      console.log('Received response:', response);
      if (response.success) {
        setOldUsersCount(response.count);
      }
    } catch (error) {
      console.error('Error checking old users:', error);
    } finally {
      setLoadingOldUsers(false);
    }
  };

  useEffect(() => {
    request.get('/api/statistics/exercises').then((data) => {
      setSkillCount(data.total);
      console.log(data);
    });

    // Automatically load old users count on component mount
    loadOldUsersCount();
  }, []);

  const checkOldUsers = async () => {
    await loadOldUsersCount();
  };

  return (
    <div>
      <p>
        Number of questions answered by signed in users:
        <br />
        {skillCount}
      </p>
      <p>
        <strong>Yli 3 vuotta vanhat käyttäjät: </strong>
        {loadingOldUsers ? (
          <span>Ladataan...</span>
        ) : oldUsersCount !== null ? (
          <span style={{ color: oldUsersCount > 0 ? '#ff4d4f' : '#52c41a' }}>
            <strong>{oldUsersCount}</strong> käyttäjää
          </span>
        ) : (
          <span style={{ color: '#999' }}>Ei tietoa</span>
        )}
      </p>
      <p>
        <Button onClick={checkOldUsers} loading={loadingOldUsers} size="small">
          Päivitä luku
        </Button>
      </p>
    </div>
  );
};

export default (): React.ReactNode => (
  <>
    <Tabs defaultActiveKey="1">
      <Tabs.TabPane tab="Yleiset" key="1">
        <Space direction="vertical" style={{ width: '100%' }}>
          <LicenseCreationWindow />
          <ControllerRoleCreation />
          <Card title="Linkit">
            <Space size="middle">
              <Link to="/code">Kutsumissivu</Link>
              <Link to="/games">Pelisivu</Link>
            </Space>
          </Card>
          <Card title="Statistiikka">
            <Statistics />
          </Card>
          <Card title="Adminin käskyt">
            <Space size="middle" direction="vertical">
              <Button
                danger
                onClick={() => {
                  request.post('/api/admin/clean-short');
                }}
              >
                Poista alle neljän kysymyksen setit
              </Button>
              <Button
                danger
                onClick={() => {
                  request.post('/api/admin/clean-numeric');
                }}
              >
                Poista setit, joiden otsikko on numero
              </Button>
              <Button
                danger
                type="primary"
                onClick={async () => {
                  try {
                    // First check how many users would be affected using dry run
                    const countResponse = await request.post('/api/admin/anonymize-old-users', {
                      data: { dryRun: true },
                    });
                    const userCount = countResponse.success ? countResponse.count : 0;

                    if (userCount === 0) {
                      alert('Ei löytynyt yli 3 vuotta vanhoja käyttäjiä.');
                      return;
                    }

                    if (
                      window.confirm(
                        `Oletko varma? Tämä anonymisoi ${userCount} käyttäjää, jotka ovat yli 3 vuotta vanhoja (GDPR).`,
                      )
                    ) {
                      const response = await request.post('/api/admin/anonymize-old-users', {
                        data: { dryRun: false },
                      });
                      if (response.success) {
                        alert(`Onnistui: ${response.message}`);
                        // Refresh the old users count in Statistics component
                        window.location.reload();
                      } else {
                        alert('Virhe: Anonymisointi epäonnistui');
                      }
                    }
                  } catch (error) {
                    console.error('Error anonymizing old users:', error);
                    alert('Virhe: Anonymisointi epäonnistui');
                  }
                }}
              >
                Anonymisoi yli 3 vuotta vanhat käyttäjät (GDPR)
              </Button>
              <AnonymizeForm />
            </Space>
          </Card>
        </Space>
      </Tabs.TabPane>
      <Tabs.TabPane tab="Pelit" key="2">
        <Space>
          <Card title="Lisää peli">
            <GamesManagement />
          </Card>
        </Space>
      </Tabs.TabPane>
      <Tabs.TabPane tab="Opettajat" key="3">
        <TeacherUserView />
      </Tabs.TabPane>
      <Tabs.TabPane tab="Uutiset" key="4">
        <NewsManagement />
      </Tabs.TabPane>
    </Tabs>
  </>
);
