import { Button, Modal, Table, Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import request from '@/utils/request';
import { SyncOutlined } from '@ant-design/icons';

import type { UserView } from '@/globalDataTypes';
const { TabPane } = Tabs;

const getExerciseRowById = (exercise: [question: string, answer: string], id: string) =>
  exercise.find((e) => e.key === id);

export default ({
  location = null,
  groupId = location?.query.groupId ?? '',
  userId = location?.query.userId ?? '',
  exerciseId = location?.query.exerciseId ?? '',
  exerciseTitle = location?.query.title ?? '',
  userEmail = location?.query.email ?? '',
  shownExercisesType,
  modalVisible,
  setModalVisible,
}: UserView) => {
  const [userData, setUserData] = useState();
  // console.log('userData', userData);
  // if (userData) console.log('userData', transformDataForGridTable(userData));

  const [activeTabKey, setActiveTabKey] = useState(exerciseTitle);
  // const match = useRouteMatch();

  // const [modalVisible, setModalVisible] = useState<boolean>(false);

  const exerciseQuery =
    exerciseId && shownExercisesType !== 'actives' ? `&exerciseId=${exerciseId}` : '';
  const groupQuery = groupId ? `&groupId=${groupId}` : '';

  const getUserData = () => {
    // if (match.params?.page)
    //   request(`/api/skills/user/${match.params.page}`).then((r) => setUserData(r));

    if (userId) {
      setUserData(null);
      request(`/api/skills/actives/?userId=${userId}` + groupQuery + exerciseQuery, {}).then(
        (r) => {
          setUserData(r);
          setActiveTabKey(exerciseTitle ? exerciseTitle : userData?.exercises[0]?.title);
        },
      );
    } else console.error('userId param missing');
    // if (userId) {
    //   setUserData(null);
    //   request(
    //     `/api/skills/data/actives/?groupId=${groupId}&userId=${userId}` + exerciseQuery,
    //     {},
    //   ).then((r) => setUserData(r));
    // } else throw Error('param missing');
  };

  useEffect(() => {
    getUserData();
  }, [exerciseId, userId]);

  const { t } = useTranslation();
  return (
    <>
      {userData ? (
        <Modal
          width="900px"
          //  title={'Osaamistiedot - ' + userEmail}
          title={t('menu.lorug.skilldata')}
          // alttranslation title={t( 'menu.lorug.skillinfo' ) + ' - ' + userEmail}
          open={modalVisible}
          onOk={() => setModalVisible(false)}
          onCancel={() => setModalVisible(false)}
          footer={
            <Button onClick={() => setModalVisible(false)}>{t('component.lorug.close')}</Button>
          }
        >
          {/* <UserModalView
                groupId={modalData?.groupId}
                userId={modalData?.userId}
                exerciseId={exercisesToGetType === 'actives' ? '' : modalData?.exerciseId}
                exerciseTitle={modalData?.exerciseTitle ?? 'missing title'}
              /> */}
          {userData?.exercises ? (
            <div className="card-container">
              <Tabs
                type="card"
                activeKey={activeTabKey}
                onChange={(activeKey) => setActiveTabKey(activeKey)}
              >
                {userData.exercises?.map((exercise) => (
                  <TabPane tab={exercise.title} key={exercise.title}>
                    <UserSkillTable getUserData={getUserData} exerciseData={exercise} />
                  </TabPane>
                ))}
              </Tabs>

              {/* //   <TabPane style={{ paddingLeft: '0px', paddingTop: 16 }} tab="Osaaminen" key="2">
            //     <Tabs className="inner-card-container" tabPosition="top" type="line" defaultActiveKey="1">
            //       <TabPane style={{ padding: '32 !important', margin: '32 !important' }} tab={"Valitut setit"} key="1">
            //         <Gridi id={userData.id} />
            //       </TabPane>
            //       <TabPane tab="Kaikki seuratut" key="2">
            //         <Gridi id={userData.id} setsToGetType="favorites" />
            //       </TabPane>
            //     </Tabs>
            //   </TabPane>
            //   <TabPane tab="Kysymyssetit" key="3">
            //     <ExercisesList id={userData.id} />
            //   </TabPane> */}
            </div>
          ) : (
            <h1>{t('component.lorug.groupjoin.remind')}</h1>
          )}
        </Modal>
      ) : null}
    </>
  );
};

const UserSkillTable = ({ getUserData, exerciseData }: any) => {
  const { t } = useTranslation();
  const columns = [
    {
      // title: 'Kysymys',
      title: (
        <>
          <Button
            onClick={(e) => {
              getUserData();
              e.preventDefault();
              e.stopPropagation();
            }}
            style={{ marginRight: 16 }}
          >
            <SyncOutlined />
          </Button>
          <>{t('component.lorug.question')}</>
        </>
      ),
      dataIndex: 'id',
      // sorter: (a, b) => a.title.toLowerCase().localeCompare(b.title.toLowerCase()),
      // sortDirections: ['descend', 'ascend'],
      render: (id: string) => {
        const question = getExerciseRowById(exerciseData.questions, id)?.question;
        return question ? question : <strong style={{ color: 'red' }}>{t('ed')}</strong>;
      },
      key: 'key',
      // width: 250,
      textWrap: 'word-break',
      ellipsis: true,
    },
    {
      title: t('component.lorug.answer'),
      dataIndex: 'id',
      render: (id: string) => {
        const question = getExerciseRowById(exerciseData.questions, id)?.answer;
        return question ? question : <strong style={{ color: 'red' }}>{t('ed')}</strong>;
      },
    },
    {
      title: t('component.lorug.level'),
      dataIndex: 'skill',
      key: 'skill',
      defaultSortOrder: 'ascend',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => a.skill - a.count / 10000 - (b.skill - b.count / 10000),
    },
    {
      title: t('component.lorug.given.answers-nodash'),
      dataIndex: 'count',
      key: 'count',
      sortDirections: ['descend', 'ascend'],
      sorter: (a, b) => a.count - b.count,
    },
    {
      title: t('component.lorug.group.wrong-answers'),
      key: 'incorrect_count',
      render: (text: any, record: any) => {
        return Math.abs((record.count - text.skill) / 2);
      },
    },
    {
      title: t('component.lorug.answer.correct'),
      key: 'correct_count',
      render: (text: any, record: any) => {
        return Math.abs((record.count + text.skill) / 2);
      },
    },
  ];

  return (
    <Table
      columns={columns}
      dataSource={exerciseData.skillData}
      pagination={false}
      // INFO makes footer always visible on larger screens
      scroll={window.innerHeight > 700 ? { y: window.innerHeight / 2 } : false}
      locale={{
        ...window.locales?.table,
        emptyText: t('component.lorug.datasetempty'),
      }}
    />
  );
};
