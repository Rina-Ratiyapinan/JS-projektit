import { Button, Card, List, Select, Typography } from 'antd';
import React, { useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { connect, FormattedMessage, history, useSelector } from 'umi';
const { Option } = Select;

import GameLabel from '@/components/GameLabel';
import FeedbackModal from '@/components/Games/FeedBackModal';
import HowDoYouFeel from '@/components/HowDoYouFeel';
import PlayButton from '@/components/PlayButton';
import { AuthContext } from '@/layouts/GlobalWrapper';
import request from '@/utils/request';

import type { GroupData } from '@/globalDataTypes';
import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import type { ConnectProps, Dispatch } from 'umi';
interface SecurityLayoutProps extends ConnectProps {
  loading?: boolean;
  currentUser?: CurrentUser;
  dispatch: Dispatch;
}

interface GameDataItem {
  title: string;
  folderName: string;
  icon: string;
  label: string;
  onProduction: boolean;
  sort: number;
  description: string;
  url: string;
}

// const AuthComponent: React.FC<AuthComponentProps> = ({
const Games: React.FC<SecurityLayoutProps> = ({ dispatch }) => {
  const [gameData, setGameData] = useState<GameDataItem[]>([]);
  const [allGamesData, setAllGamesData] = useState<any[]>([]);
  const [activeGroupInfo, setActiveGroupInfo] = useState<GroupData>();
  // State for displaying 'No active sets' overlay
  const [activeSets, setActiveSets] = useState(true);
  // If user is logged in, take default activeGroup from currentUser.activeGroup.id
  const [activeGroup, setActiveGroup] = useState<string | null>(null);
  // Show feedback modal only when returning from a game
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);

  const { currentUser } = useSelector((state: ConnectState) => state.user);
  const { t } = useTranslation();
  const authContextValue = useContext(AuthContext);
  if (authContextValue) {
    const { setSlackBtnEnabled } = useContext(AuthContext);
    setSlackBtnEnabled(true);
  }

  // Check on component mount if user is returning from a game
  useEffect(() => {
    const isComingFromGame = sessionStorage.getItem('navigatedToGame');
    const lastGame = localStorage.getItem('lastGame');

    if (isComingFromGame && lastGame) {
      setShowFeedbackModal(true);
      // Clear the flag so modal doesn't show again
      sessionStorage.removeItem('navigatedToGame');
      // Clear lastGame after a short delay to allow FeedbackModal to read it
      setTimeout(() => {
        localStorage.removeItem('lastGame');
      }, 1000);
    }
  }, []);

  // Check if ClassRaceGame is available in production using original games data
  const isClassRaceGameAvailable = () => {
    return allGamesData.some(
      (game: any) =>
        (game.url?.split(' ').join('') === 'ClassRaceGame' || game.name === 'ClassRaceGame') &&
        game.onProduction === true,
    );
  };

  /**
   * Get groupId first from the addressbar, then currenUser.
   * if currenUser's active group differs from the groupId obtained
   * from the addressbar, set it as active and reload the page
   *
   * If everything fails, redirect to /code
   */

  function handleGroupSelect(id: string, option?: any) {
    request.post('/api/users/setActiveGroup', { data: { groupId: id } });
    // Hack
    //location.reload();

    if (!option?.children) return;

    dispatch({
      type: 'user/saveCurrentUser',
      payload: {
        ...currentUser,
        activeGroup: {
          id,
          name: typeof option.children === 'string' ? option.children : '??',
        },
      },
    });
  }

  useEffect(() => {
    (async function iife() {
      const urlParams = new URLSearchParams(window.location.search);
      let groupId: string | undefined | null;
      if (urlParams.get('groupId')) {
        groupId = urlParams.get('groupId');
      } else if (urlParams.get('groupCode')) {
        groupId = (await request.get(`/api/groups/${urlParams.get('groupCode')}/info`)).id;
      } else if (currentUser?.activeGroup) {
        groupId = currentUser.activeGroup.id;
      }
      //console.log('IDDDDDD',groupId)
      window.utils.groupId = groupId;

      // if user is logged in and NOT following (aka joined) the group
      if (currentUser?.id) {
        // if id exists -> user is logged in
        if (
          !currentUser.followingGroups.find((g: string) => g.id === groupId) &&
          !currentUser?.activeGroup?.id
        ) {
          history.replace('/code');
          return;
        }
      }

      // If groupId from addressbar differs from currentUser's activeGroup, set it (addressbar groupId)
      // as active and refresh the page
      if (currentUser?.activeGroup && currentUser.activeGroup.id !== groupId) {
        await request.post('/api/users/setActiveGroup', { data: { groupId } });
        history.replace('/games');
        location.reload();
        return;
      }
      if (groupId) {
        // Get all games for the group
        const gamesResponse = await request.get(`/api/groups/games?groupId=${groupId}`);
        const allGamesResponse = await request.get(`/api/games/`);

        const disabledGames = gamesResponse || [];
        const disabledGameIds = disabledGames.map((g) => g.id);

        // Filter out disabled games from all available games
        const availableGames =
          allGamesResponse.games?.filter(
            (g) => g.onProduction === true && !disabledGameIds.includes(g.id),
          ) || [];

        const sortedData = availableGames.sort((a, b) => a.sort - b.sort);

        // Store all games data for ClassRaceGame availability check
        setAllGamesData(availableGames);

        if (window.isMobile) {
          const mobileGames = sortedData.filter((g) => g.description?.includes('📱'));
          const data: GameDataItem[] = mobileGames
            ?.map((g) => {
              const nameSpaceRemoved = g.url.split(' ').join('');
              const label = g.description;
              if (label && !label.includes('📱')) {
                console.log(g);
                return {};
              } else {
                return {
                  title: g,
                  folderName: nameSpaceRemoved,
                  icon: nameSpaceRemoved + '.jpg',
                  label: label,
                };
              }
            })
            .filter((game: GameDataItem) => game.folderName !== 'ClassRaceGame');
          setGameData(data);
        } else {
          const data = sortedData
            ?.map((g) => {
              const nameSpaceRemoved = g.url.split(' ').join('');
              const label = g.description;
              return {
                title: g,
                folderName: nameSpaceRemoved,
                icon: nameSpaceRemoved + '.jpg',
                label: label,
              };
            })
            .filter((game: GameDataItem) => game.folderName !== 'ClassRaceGame');
          setGameData(data);
        }

        setGroupId(groupId);
      } else history.replace('/code');
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser]);

  /**
   * When activeGroup changes, check if group have any active sets and
   * store groupInfo to state (which includes teacher's license status)
   */

  useEffect(() => {
    (async function iife() {
      if (!activeGroup) return;
      try {
        const groupData = await request.get(`/api/groups/actives?groupId=${activeGroup}`);
        // if group have 0 actice exercises, set activesets -state to false
        if (groupData.activesCount === 0) {
          setActiveSets(false);
        } else {
          setActiveSets(true);
        }
        setActiveGroupInfo(groupData);
      } catch (e) {
        console.error(e);
      }
    })();
  }, [activeGroup]);

  function setGroupId(groupId: string) {
    localStorage.setItem('groupId', groupId);
    if (activeGroup !== groupId) setActiveGroup(groupId);
  }

  const navigateToGame = (folderName: string) => {
    // Store the game folder name in localStorage
    localStorage.setItem('lastGame', folderName);

    // Set flag that user is navigating to a game
    sessionStorage.setItem('navigatedToGame', 'true');

    history.push(
      `${
        window.utils.isDemoPage() ? '/play/' : window.utils.isPlayPage() ? '/play/' : '/games/'
      }${folderName}`,
    );
  };

  const joinLiveQuiz = () => {
    // Open ClassRaceGame with student role using current group
    if (!window.utils.isPlayPage()) {
      window.open(`/games/ClassRaceGame?role=student&groupId=${activeGroup}`, '_self');
    } else {
      window.open(`/play/ClassRaceGame?role=student&groupId=${activeGroup}`, '_self');
    }
  };

  //console.log(activeGroupInfo);
  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      {showFeedbackModal && localStorage.getItem('lastGame') && (
        <FeedbackModal
          gameName={localStorage.getItem('lastGame')}
          visible={true}
          currentUser={currentUser}
        />
      )}

      {window.utils.isPlayPage() && (
        <Button
          onClick={() => history.replace('/user/login')}
          type="primary"
          size="large"
          style={{
            position: 'fixed',
            top: '1em',
            right: '1em',
            zIndex: 9999,
          }}
        >
          {' '}
          {t('menu.account.signin')}
        </Button>
      )}

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '10px',
          margin: '20px',
        }}
      >
        {currentUser?.followingGroups ? (
          currentUser?.followingGroups.length > 1 ?? false ? (
            <Select
              //Ryhman valinta
              dropdownStyle={{ backgroundColor: '#fff8' }}
              defaultValue={currentUser?.activeGroup?.id ?? currentUser?.followingGroups[0]?.id}
              style={{
                minWidth: 120,
                fontSize: 'large',
                color: window.colors.blue,
              }}
              onChange={handleGroupSelect}
            >
              {currentUser.followingGroups?.map((g) => <Option value={g.id}>{g.name}</Option>)}
            </Select>
          ) : currentUser.followingGroups[0] ? (
            handleGroupSelect(currentUser.followingGroups[0]?.id)
          ) : null
        ) : null}

        {/* LiveQuiz Join Button */}
        {activeGroup && isClassRaceGameAvailable() && (
          <Button
            type="primary"
            onClick={joinLiveQuiz}
            style={{
              backgroundColor: '#52c41a',
              borderColor: '#52c41a',
            }}
          >
            🎯 {t('component.lorug.group.join-livequiz', 'Join LiveQuiz')}
          </Button>
        )}
      </div>

      {activeSets === false && ( // If group has 0 active exercises (or sets)
        <div className="game-card-no-sets">
          <h1>
            <FormattedMessage id="games.noActiveSets" />
          </h1>
          <Button color="#efefef" size="large" onClick={() => location.reload()}>
            <FormattedMessage id="games.reloadPage" />
          </Button>
        </div>
      )}

      {currentUser?.id && <HowDoYouFeel />}

      <div />
      <List
        style={{ width: '90vw', left: '5vw' }}
        grid={{
          gutter: 16,
          xs: 1,
          sm: 2,
          md: 2,
          lg: 3,
          xl: 4,
          xxl: 5,
        }}
        dataSource={gameData}
        renderItem={(item) => (
          <List.Item style={{ backgroundColor: '#0000' }}>
            <Card
              hoverable
              bordered={false}
              style={{ height: '300px', maxWidth: '540px', backgroundColor: '#1abc9c' }}
              onClick={() => navigateToGame(item.folderName)}
              cover={
                // INFO hover effect causes a bug on some mobile devices
                window.innerWidth > 1023 ? (
                  <>
                    <GameLabel text={item.label} />
                    <div className="game-card" style={{ height: '300px', borderRadius: '8px' }}>
                      <PlayButton />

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
                  </>
                ) : (
                  <>
                    <img
                      style={{
                        height: '300px',
                        borderRadius: '16px',
                        objectFit: 'cover',
                      }}
                      alt={item.title}
                      // onError={e=>console.log(e.currentTarget.parentNode)}
                      onError={(e) =>
                        (e.currentTarget.parentNode.parentNode.style.display = 'none')
                      }
                      src={`${window.urls.storageGames}${item.icon}`}
                    />
                  </>
                )
              }
            />
          </List.Item>
        )}
      />
      {window.isMobile ? <Typography>More games on desktop, laptop page!</Typography> : <></>}
    </div>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(Games);
