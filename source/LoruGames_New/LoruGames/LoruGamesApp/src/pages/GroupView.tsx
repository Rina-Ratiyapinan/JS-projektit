import {
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Collapse,
  Divider,
  List,
  message,
  notification,
  Popconfirm,
  Table,
  Tabs,
  Typography,
} from 'antd';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Script from 'react-load-script';
import { connect, history, Link, useParams } from 'umi';

import ExercisePreviewDrawer from '@/components/ExercisePreviewDrawer';
import Gridi from '@/components/Gridi';
import PayButton from '@/components/PayButton';
import PremiumUpgradePrompt from '@/components/PremiumUpgradePrompt';
import { unfavoriteExercise } from '@/services/exercise';
import { hasValidLicense } from '@/utils/premiumUtils';
import request from '@/utils/request';

import GroupDataInfo from '../components/GroupDataInfo';
import UserViewModal from './UserViewModal';

import type { ConnectState } from '@/models/connect';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import type { ConnectProps } from 'umi';
const { TabPane } = Tabs;

import type { ExerciseDataType, GroupData, UserView } from '@/globalDataTypes';
import type { CurrentUser } from '@/models/user';
// const ViewData = {
//   actives: null,
//   tabSelected: null
// };

// const ViewContext = React.createContext(ViewData);
export interface GlobalHeaderRightProps extends Partial<ConnectProps> {
  currentUser?: CurrentUser;
}
const GroupView: React.FC<GlobalHeaderRightProps> = (props) => {
  const { currentUser, dispatch } = props;
  // console.log(props);
  //console.log(currentUser);
  const { t } = useTranslation();
  const [groupData, setGroupData] = useState<GroupData>();
  // TEMP fix a bug where grids from wrong tabs render on state change
  const [activePane, setActivePane] = useState('1');
  // TODO TEMP HACK OPTIMIZE setRootActivePane used to always display selected exercises in the grid
  const [rootActivePane, setRootActivePane] = useState('2');
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [modalData, setModalData] = useState<UserView>();
  const [gamesData, setGamesData] = useState({});
  const [disabledGamesData, setDisabledGamesData] = useState([]);
  const [groupName, setEditedGroupName] = useState(groupData?.name);
  const hasLicense = hasValidLicense();

  function handleModalData(gridiCellData: UserView) {
    if (!gridiCellData || !gridiCellData?.userId) return;
    setModalVisible(true);
    setModalData({
      groupId: groupData?.id ?? '',
      userId: gridiCellData?.userId ?? '',
      userEmail: gridiCellData?.userEmail ?? '',
      exerciseId: gridiCellData?.exerciseId,
      exerciseTitle: gridiCellData?.exerciseTitle ?? '',
      shownExercisesType: gridiCellData?.shownExercisesType ?? '',
    });
  }

  const params = useParams();

  const getGroupData = () => {
    request(`/api/groups/${params.page}/users`, {}).then((r) => {
      //TODO SECURITY missing backend check for group ownership
      const groupId = r?.id ?? null;
      if (
        currentUser.createdGroups.includes(groupId) ||
        currentUser.sharedGroups.includes(groupId) ||
        currentUser.currentAuthority === 'admin'
      ) {
        setGroupData(r);
        setEditedGroupName(r.name);
        request(`/api/games/`, {}).then((r) => {
          setGamesData(r);
        });

        request(`/api/groups/games?groupId=${groupId}`, {}).then((g) => {
          setDisabledGamesData(g);
        });
      } else {
        notification.warning({
          message:
            'You are missing permission to view groups data. Ask the group owner to share it with you.',
        });
        history.replace('/portal/groups-management');
      }
    });
  };

  const onGroupNameEdit = (name) => {
    //console.log(name)
    if (!groupData) return;
    request('/api/groups/edit', {
      method: 'POST',
      data: { groupId: groupData.id, name: name },
    }).then((r) => {
      const grp: GroupData = groupData;
      grp.name = name;
      setGroupData(grp);
      setEditedGroupName(name);
    });
  };

  const getGamesData = () => {
    request(`/api/games/`, {}).then((r) => {
      setGamesData(r);
    });
  };

  const handleActiveGames = (e: CheckboxChangeEvent) => {
    const gameId = e.target.id;
    const isCurrentlyDisabled = disabledGamesData.some((g) => g.id === gameId);

    if (e.target.checked) {
      // Game is being enabled - remove from disabled list
      if (isCurrentlyDisabled) {
        request.delete(`/api/groups/${groupData?.code}/game?gameId=${gameId}`).then(() => {
          const updatedDisabled = disabledGamesData.filter((g) => g.id !== gameId);
          setDisabledGamesData(updatedDisabled);
        });
      }
    } else {
      // Game is being disabled - add to disabled list
      request.post(`/api/groups/games/?groupId=${groupData?.id}&gameId=${gameId}`).then(() => {
        // Add the game to disabled list
        const gameToDisable = gamesData.games?.find((g) => g.id === gameId);
        if (gameToDisable) {
          setDisabledGamesData([...disabledGamesData, gameToDisable]);
        }
      });
    }
  };

  useEffect(() => {
    getGroupData();
    // getGamesData();
  }, []); // Keep only this one with empty dependency array

  const writeToClipboard = (text: string) => navigator.clipboard.writeText(text);

  // Check if ClassRaceGame is available in production
  const isClassRaceGameAvailable = () => {
    if (!gamesData || typeof gamesData !== 'object' || !('games' in gamesData)) {
      return false;
    }
    const games = (gamesData as any).games;
    if (!Array.isArray(games)) {
      return false;
    }
    const classRaceGame = games.find(
      (game: any) =>
        game.url?.split(' ').join('') === 'ClassRaceGame' || game.name === 'ClassRaceGame',
    );
    return classRaceGame?.onProduction === true;
  };

  const startLiveQuiz = async () => {
    try {
      // Set current group for the user using correct API
      await request.post('/api/users/setActiveGroup', {
        data: { groupId: groupData?.id },
      });

      // Update user state
      if (dispatch) {
        dispatch({
          type: 'user/saveCurrentUser',
          payload: {
            ...currentUser,
            activeGroup: {
              id: groupData?.id,
              name: groupData?.name || '??',
            },
          },
        });
      }

      // Set localStorage groupId (like Games.tsx does)
      localStorage.setItem('groupId', groupData?.id || '');

      // Set window.utils.groupId (like Games.tsx does)
      window.utils.groupId = groupData?.id;

      // Open ClassRaceGame with teacher role and groupId parameter
      window.open(`/games/ClassRaceGame?role=teacher&groupId=${groupData?.id}`, '_blank');
    } catch (error) {
      message.error('Failed to start LiveQuiz');
    }
  };

  return (
    <>
      {groupData ? (
        <>
          <div className="group-view-header">
            <div className="group-view-title">
              <Typography.Title editable={{ onChange: onGroupNameEdit }}>
                {groupName}
              </Typography.Title>
              {isClassRaceGameAvailable() && (
                <Button
                  type="primary"
                  size="large"
                  onClick={startLiveQuiz}
                  style={{
                    marginTop: '10px',
                    backgroundColor: '#52c41a',
                    borderColor: '#52c41a',
                  }}
                >
                  🎯 {t('component.lorug.group.start-livequiz', 'Start Class LiveQuiz')}
                </Button>
              )}
              <p>{groupData.description}</p>
            </div>
          </div>
          <div className="group-view-cards">
            <div className="invite-cards">
              <h2>{t('component.lorug.group.invite-students')}</h2>

              <Card className="invite-card" id="invite-code">
                <h2 style={{ fontSize: 'xx-large' }}>{t('component.lorug.group.code')}</h2>
                <Link style={{ fontSize: 'xx-large' }} to={`/groups/${groupData.code}/join`}>
                  {groupData.code.toUpperCase()}
                </Link>
                <Button
                  key="group-code-copy"
                  onClick={() => writeToClipboard(groupData.code.toUpperCase())}
                >
                  {t('component.lorug.copy')}
                </Button>
              </Card>
              <Card className="card-container">
                <h2>{t('component.lorug.group.with-login')}</h2>
                <Link to={`/games?groupId=${groupData.id}`}>
                  {location.host}/games?groupId={groupData.id}
                </Link>
                <Button
                  key="copyGamesGroupId"
                  onClick={() => writeToClipboard(`${location.host}/games?groupId=${groupData.id}`)}
                >
                  {t('component.lorug.copy')}
                </Button>
              </Card>

              <Card className="card-container">
                <h2>{t('component.lorug.group.without-login')}</h2>
                <Link
                  target="_blank"
                  to={`/play?groupId=${groupData.id}`}
                >{`${location.host}/play?groupId=${groupData.id}`}</Link>
                <Button
                  key="without-login-copy"
                  onClick={() =>
                    writeToClipboard(`${location.host}/play?groupCode=${groupData.code}`)
                  }
                >
                  {t('component.lorug.copy')}
                </Button>
              </Card>
              <Card className="card-container">
                <h2>Google Classroom</h2>
                <div>
                  <div
                    className="g-sharetoclassroom"
                    data-size="32"
                    data-url={`https://lorugames.com/groups/${groupData.code}/join`}
                  />
                </div>
                <span>&nbsp;</span>
              </Card>
            </div>
          </div>

          <Script url="https://apis.google.com/js/platform.js" async defer />
          <GroupDataInfo groupId={(groupData as GroupData).id} />
          {modalData ? (
            <UserViewModal
              modalVisible={modalVisible}
              setModalVisible={setModalVisible}
              groupId={modalData?.groupId}
              userId={modalData?.userId}
              exerciseId={modalData?.exerciseId}
              exerciseTitle={modalData?.exerciseTitle ?? 'missing title'}
              userEmail={modalData?.userEmail}
              shownExercisesType={modalData?.shownExercisesType}
            />
          ) : null}
          <div className="card-container">
            {!window.user.hasValidLicense && <></>}

            <Tabs type="card" defaultActiveKey="2" onChange={(key) => setRootActivePane(key)}>
              <TabPane tab={t('component.lorug.group.participants')} key="1">
                <GroupUsersView groupData={groupData} setGroupData={setGroupData} />
              </TabPane>
              <TabPane
                style={{ paddingLeft: '0px', paddingTop: 16, position: 'relative' }}
                tab={t('component.lorug.group.class-progress')}
                key="2"
              >
                <div className="pay-button-container">{!hasLicense && <PayButton />}</div>
                {rootActivePane === '2' ? (
                  <Tabs
                    className="inner-card-container"
                    tabPosition="top"
                    type="line"
                    defaultActiveKey="1"
                    onChange={(key) => setActivePane(key)}
                    activeKey={activePane}
                  >
                    <TabPane
                      style={{ padding: '32 !important', margin: '32 !important' }}
                      tab={t('component.lorug.group.actives')}
                      key="1"
                    >
                      {activePane === '1' ? (
                        <Gridi groupId={groupData.id} onCellClick={handleModalData} />
                      ) : null}
                    </TabPane>

                    <TabPane tab={t('component.lorug.exercise.sets.followed')} key="2">
                      {activePane === '2' ? (
                        <Gridi
                          groupId={groupData.id}
                          exercisesToGetType="favorites"
                          onCellClick={handleModalData}
                        />
                      ) : null}
                    </TabPane>
                  </Tabs>
                ) : null}
                {/* <Typography
                  style={{
                    padding: 8,
                    color: '#00000080',
                    backgroundColor: window.colors.portalBackgroundColor,
                  }}
                >
                  {t( 'component.lorug.temp.progress-limit-info' )}
                </Typography> */}
              </TabPane>

              <TabPane tab={t('menu.lorug.exercise.sets')} key="3">
                <ExercisesList id={groupData.id} />
              </TabPane>
              <TabPane
                tab={
                  !hasValidLicense() ? (
                    <Badge.Ribbon
                      style={{
                        transform: 'translateY(-80%) translateX(7%) scale(0.7)',
                        transformOrigin: 'top right',
                      }}
                      text="premium"
                      color="gold"
                    >
                      <span>{t('menu.lorug.games')}</span>
                    </Badge.Ribbon>
                  ) : (
                    t('menu.lorug.games')
                  )
                }
                key="4"
              >
                <GamesList
                  id={groupData.id}
                  data={gamesData}
                  disabledGames={disabledGamesData}
                  handleActiveGames={handleActiveGames}
                />
              </TabPane>
            </Tabs>
          </div>
        </>
      ) : null}
    </>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(GroupView);

const GroupUsersView = ({ groupData, setGroupData }) => {
  const removeFromGroup = (id: string) => {
    return request.delete(`/api/groups/${groupData.code}/user?userId=${id}`).then(() => {
      groupData.users = groupData.users.filter((u) => u.id !== id) || [];
      setGroupData({ ...groupData });
    });
  };
  const { t } = useTranslation();

  const columns = [
    {
      title: '',
      dataIndex: 'avatar',
      render: (data: string) => <Avatar src={data} />,
    },
    {
      title: t('menu.lorug.account.name'),
      dataIndex: 'fullName',
      key: 'name',
    },
    {
      title: t('app.settings.basic.email'),
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: t('menu.lorug.account.type'),
      dataIndex: 'currentAuthority',
      key: 'type',
    },
    {
      title: '',
      dataIndex: 'id',
      render: (id: string) => (
        <>
          <Popconfirm
            title={t('component.lorug.remove-message')}
            description={groupData.users.find((u) => u.id == id).name}
            onConfirm={() => removeFromGroup(id)}
            onCancel={() => console.log('cancel')}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>{t('component.noticeIcon.clear')}</Button>
          </Popconfirm>
        </>
      ),
    },
  ];

  return (
    <>
      {groupData ? (
        // <PageHeaderWrapper
        //   style={{ whiteSpace: 'pre-wrap' }}
        //   content={
        //     <>
        //       {groupData.name} {'    '} {groupData.description} {'    '}
        //       <Link to={`/groups/${groupData.code}/join`}>{groupData.code.toUpperCase()}</Link>
        //     </>
        //   }
        // >

        <Table
          dataSource={groupData.users}
          columns={columns}
          locale={window.locales.table}
          pagination={false}
        />
      ) : // <p style={{ textAlign: 'center', marginTop: 24 }}>
      //   Haluatko saada tarkempaa ohjetta? Käy tutustumassa{' '}
      //   <Link to="#ohjeet" target="_blank" rel="noopener noreferrer">
      //     ohjeet
      //   </Link>{' '}
      //   sivulla。
      // </p>
      // </PageHeaderWrapper>
      null}
    </>
  );
};

// TODO remove need for forceupdate
// TODO repeating code, use existing component instead
// TODO remove andtdesign  table when on mobile.
const ExercisesList: React.FunctionComponent<any> = ({ id }) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<string[]>([]);
  const [allSelectedRowKeys, setAllSelectedRowKeys] = useState([]);

  const [data, setData] = useState([]);
  const [dataInFolders, setDataInFolders] = useState([]);
  // States and handler for showing expanded exercise in a drawer
  const [drawerVisible, setDraweVisible] = useState(false);

  const [drawerExerciseId, setDrawerExerciseId] = useState<string>();

  const { t } = useTranslation();

  const handleExpandExercise = (exerciseSlug: string) => {
    setDrawerExerciseId(exerciseSlug);
    setDraweVisible(true);
  };
  const sorterFunction = (a: ExerciseDataType, b: ExerciseDataType, field: any) => {
    if (!a[field]) return 1;
    if (!b[field]) return -1;
    return a[field].toLocaleLowerCase() < b[field].toLocaleLowerCase() ? -1 : 1;
  };

  const columns = [
    {
      title: t('component.lorug.table.title'),
      dataIndex: 'title',
      render: (text: string, record: ExerciseDataType) => (
        <a onClick={() => handleExpandExercise(record.slug)}>{text}</a>
      ),
      sorter: (a: any, b: any) => sorterFunction(a, b, 'title'),
    },
    // {
    //   title: t('component.lorug.question.set.active'),
    //   dataIndex: 'isActive',
    //   render: (_: unknown, record: ExerciseDataType) => {
    //     return (
    //       <span>
    //         {selectedRowKeys.includes(record.key) ? t('component.lorug.question.set.active') : ''}
    //       </span>
    //     );
    //   },
    //   sorter: (a: ExerciseDataType, b: ExerciseDataType) => {
    //     return (
    //       (selectedRowKeys.includes(a.key) ? 1 : 0) - (selectedRowKeys.includes(b.key) ? 1 : 0)
    //     );
    //   },
    // },
    // {
    //   title: t('component.lorug.table.subject'),
    //   dataIndex: 'subject',
    //   sorter: (a: any, b: any) => sorterFunction(a, b, 'subject'),
    // },
    {
      title: t('component.lorug.table.topic'),
      dataIndex: 'subjectArea',
      sorter: (a: any, b: any) => sorterFunction(a, b, 'subjectArea'),
      showOnResponse: false,
      showOnDesktop: true,
    },
    {
      title: t('component.lorug.answer.actions'),
      dataIndex: 'operation',
      render: (text, record) =>
        data.length >= 1 ? (
          <>
            <Popconfirm
              title={t('component.lorug.exercise.remove')}
              onConfirm={() => {
                setData(data.filter((i) => i.slug !== record.slug));
                unfavoriteExercise(record);
              }}
            >
              <a> {t('component.noticeIcon.clear')}</a>
            </Popconfirm>
            <Divider type="vertical" />
            <Link disabled={!record?.isEditable} to={`/portal/exercises/${record.slug}`}>
              {t('component.lorug.exercise.edit')}
            </Link>
          </>
        ) : null,
    },
  ];

  //AI generated
  const groupExercisesBySubject = (exercises) => {
    const subjectsMap = new Map();
    if (!exercises) return;

    exercises.forEach((exercise: ExerciseDataType) => {
      const subject = exercise.subject;
      if (!subjectsMap.has(subject)) {
        subjectsMap.set(subject, []);
      }
      subjectsMap.get(subject).push(exercise);
    });

    return Array.from(subjectsMap).map(([subject, exercises]) => {
      return { subject, exercises };
    });
  };

  useEffect(() => {
    request.get('/api/exercises/favorited' + '?groupId=' + id).then((d) => {
      setData(d.exercises);

      setAllSelectedRowKeys(d.actives);
      const dataArray = groupExercisesBySubject(d.exercises);
      setDataInFolders(dataArray);
    });
  }, [id]);

  // TODO: lisää logiikka joka sallii useasta taulusta valita /aktivoida settejä yhtaikaa
  const handleTableSelection = (newSelectedKeys: string[], subject: string) => {
    const currentKeys = new Set(allSelectedRowKeys);
    const subjectKeys =
      dataInFolders.find((s) => s.subject === subject)?.exercises.map((e) => e.key) || [];

    // Remove all keys associated with this table/subject
    subjectKeys.forEach((key) => currentKeys.delete(key));

    // Add the newly selected keys
    newSelectedKeys.forEach((key) => currentKeys.add(key));

    const updatedKeys = Array.from(currentKeys);
    setAllSelectedRowKeys(updatedKeys);

    return request('/api/groups/actives' + '?groupId=' + id, {
      method: 'POST',
      data: { actives: updatedKeys },
    });
  };

  const TablesBySubject = () => {
    return (
      <>
        {dataInFolders?.map((subjectData) => {
          const subjectSelectedKeys = allSelectedRowKeys.filter((key) =>
            subjectData.exercises.some((e) => e.key === key),
          );

          return (
            <Collapse style={{ marginTop: '3vh' }} destroyInactivePanel key={subjectData.key}>
              <Collapse.Panel
                key="sets"
                header={subjectData.subject}
                style={subjectSelectedKeys.length > 0 ? { background: '#BAE0FF' } : {}}
              >
                <Table
                  rowSelection={{
                    selectedRowKeys: subjectSelectedKeys,
                    onChange: (keys) => handleTableSelection(keys, subjectData.subject),
                  }}
                  columns={columns}
                  dataSource={subjectData.exercises}
                  locale={window.locales.table}
                  pagination={false}
                />
              </Collapse.Panel>
            </Collapse>
          );
        })}
      </>
    );
  };

  return (
    <>
      <ExercisePreviewDrawer
        visible={drawerVisible}
        selectedExerciseId={drawerExerciseId}
        onClose={() => setDraweVisible(false)}
        hideCopyAndFollowButtons
      />
      <TablesBySubject />
      {/* <Collapse style={{ marginTop: '3vh' }} destroyInactivePanel>
       <Collapse.Panel           key="sets"
          header={t('component.lorug.question.set.archived-sets')}>
          <Table
            rowSelection={rowSelection}
            key="collapse"
            columns={columns}
            dataSource={data}
            locale={window.locales.table}
            pagination={false}
          />
        </Collapse.Panel>  
        </Collapse> */}
      <Link to="/portal/create-new-exercise">
        <h1 />
        <h1 style={{ textAlign: 'center', color: '#00BEBC' }}>{t('menu.lorug.exercise.create')}</h1>
      </Link>
    </>
  );
};

const GamesList: React.FunctionComponent<any> = ({
  id,
  data,
  disabledGames,
  handleActiveGames,
}) => {
  const { t } = useTranslation();
  const availableGames = data.games?.filter((g) => g.onProduction) || [];
  const hasLicense = hasValidLicense();

  const gameData = availableGames.map((game) => {
    const nameSpaceRemoved = game.url?.split(' ').join('');
    // Game is active (enabled) if it's NOT in the disabled list
    const isDisabled = disabledGames.some((disabledGame) => disabledGame.id === game.id);

    return {
      title: game.name,
      folderName: nameSpaceRemoved,
      icon: nameSpaceRemoved + '.jpg',
      id: game.id,
      active: !isDisabled, // Active means NOT disabled
    };
  });

  if (!hasLicense) {
    return (
      <div>
        <PremiumUpgradePrompt message={t('component.premium.games-deactivate-message')} />
        <div style={{ opacity: 0.5, pointerEvents: 'none' }}>
          <List
            style={{ width: '100%', maxWidth: '100%' }}
            grid={{
              gutter: 16,
              xs: 1,
              sm: 2,
              md: 3,
              lg: 4,
              xl: 5,
              xxl: 6,
            }}
            dataSource={gameData.slice(0, 3)} // Show only first 3 games when disabled
            renderItem={(item) => (
              <List.Item style={{ backgroundColor: '#0000', padding: '10px' }}>
                <Card
                  hoverable={false}
                  bordered={false}
                  style={{ width: '100%', aspectRatio: '1/1' }}
                  cover={
                    <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: '8px' }}>
                      <Checkbox
                        style={{
                          position: 'absolute',
                          left: '10px',
                          top: '10px',
                          zIndex: 10,
                        }}
                        disabled={true}
                        defaultChecked={item.active}
                        id={item.id}
                      />
                      <img
                        style={{
                          height: '100%',
                          width: '100%',
                          borderRadius: '8px',
                          objectFit: 'cover',
                        }}
                        alt={item.title}
                        src={`${window.urls.storageGames}${item.icon}`}
                      />
                    </div>
                  }
                />
              </List.Item>
            )}
          />
        </div>
      </div>
    );
  }

  return (
    <List
      style={{ width: '100%', maxWidth: '100%' }}
      grid={{
        gutter: 16,
        xs: 1,
        sm: 2,
        md: 3,
        lg: 4,
        xl: 5,
        xxl: 6,
      }}
      dataSource={gameData}
      renderItem={(item) => (
        <List.Item style={{ backgroundColor: '#0000', padding: '8px' }}>
          <Card
            hoverable
            bordered={false}
            style={{ width: '100%', aspectRatio: '1/1' }}
            cover={
              // INFO hover effect causes a bug on some mobile devices
              window.innerWidth > 1023 ? (
                <div
                  className="game-card"
                  style={{ width: '100%', aspectRatio: '1/1', borderRadius: '8px' }}
                >
                  <Checkbox
                    style={{
                      position: 'absolute',
                      fontSize: '20px',
                      left: '10px',
                      top: '10px',
                      zIndex: 10,
                    }}
                    onChange={handleActiveGames}
                    defaultChecked={item.active}
                    id={item.id}
                  />

                  <img
                    style={{
                      height: '100%',
                      width: '100%',
                      borderRadius: 'inherit',
                      objectFit: 'cover',
                    }}
                    alt={item.title}
                    src={`${window.urls.storageGames}${item.icon}`}
                  />
                </div>
              ) : (
                <div style={{ width: '100%', aspectRatio: '1/1', borderRadius: '8px' }}>
                  <Checkbox
                    style={{
                      position: 'absolute',
                      left: '10px',
                      top: '10px',
                      zIndex: 10,
                    }}
                    onChange={handleActiveGames}
                    defaultChecked={item.active}
                    id={item.id}
                  />

                  <img
                    style={{
                      height: '100%',
                      width: '100%',
                      borderRadius: '8px',
                      objectFit: 'cover',
                    }}
                    alt={item.title}
                    onError={(e) => (e.currentTarget.parentNode.parentNode.style.display = 'none')}
                    src={`${window.urls.storageGames}${item.icon}`}
                  />
                </div>
              )
            }
          />
        </List.Item>
      )}
    />
  );
};
