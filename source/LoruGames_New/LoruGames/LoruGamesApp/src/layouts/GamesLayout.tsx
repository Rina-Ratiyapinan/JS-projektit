import { Button, Image, Layout, Menu } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { CurrentUser } from 'umi';
import { connect, history, Outlet, useLocation } from 'umi';

import RightContent from '@/components/GlobalHeader/RightContent';
import type { ConnectState } from '@/models/connect';
import UserViewModal from '@/pages/UserViewModal';
import { MenuOutlined } from '@ant-design/icons'; // Import hamburger icon
import { css } from '@emotion/css';
import { Global } from '@emotion/react';

import SelectLang from '../components/SelectLang';

const { Header, Content } = Layout;

// Define the game paths for cleaner code
const GAME_PATHS = ['/code', '/about', '/games', '/play'];

const GamesLayout: React.FunctionComponent<{
  currentUser?: CurrentUser;
}> = ({ currentUser }) => {
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [mobileMenuVisible, setMobileMenuVisible] = useState<boolean>(false);
  const { t } = useTranslation();
  const location = useLocation();

  // Check if current path is a game path more elegantly
  const isGamePath = GAME_PATHS.some(
    (path) => location.pathname.endsWith(path) || location.pathname.endsWith(path + '/'),
  );

  return (
    <>
      {modalVisible && currentUser?.id && (
        <UserViewModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          userId={currentUser.id}
          userEmail={currentUser.email}
          shownExercisesType={'actives'}
        />
      )}

      {isGamePath ? (
        <Layout style={{ background: (window as any).colors.transparent }}>
          <Global
            styles={css`
              ::-webkit-scrollbar {
                width: 16px;
              }

              ::-webkit-scrollbar-thumb {
                background: #0c5181;
              }
              ::-webkit-scrollbar-thumb:hover {
                background: #0c4172;
              }

              ::-webkit-scrollbar-track {
                background: #00bebc;
                border: 0px none transparent;
                border-radius: 0px;
              }
            `}
          />
          <Header
            style={{
              backgroundColor: '#1677ff',
              display: 'flex',
              color: '#e6fffb',
              width: '100%',
              padding: 0,
              zIndex: 99,
            }}
          >
            {/* Left side - Logo only */}
            <div
              style={{
                display: 'flex',
                marginLeft: '10px',
                alignItems: 'center',
                minWidth: (window as any).isMobile ? '70px' : 'auto',
                flexShrink: 0,
              }}
            >
              <Image
                onClick={() => history.push('/games')}
                preview={false}
                src="/logo.svg"
                style={{ width: '70px', height: 'auto' }}
              />
            </div>

            {/* Menu in the middle */}
            {!(window as any).isMobile || mobileMenuVisible ? (
              <Menu
                style={{
                  display: 'flex',
                  width: '100%',
                  backgroundColor: '#1677ff',
                  textAlign: 'center',
                  flexDirection: (window as any).isMobile ? 'column' : 'row',
                  justifyContent: (window as any).isMobile ? 'flex-start' : 'center',
                  marginLeft: (window as any).isMobile ? '10px' : '-70px',
                  fontSize: (window as any).isMobile ? 'medium' : 'large',
                  position: (window as any).isMobile ? 'absolute' : 'static',
                  top: (window as any).isMobile ? '64px' : 'auto',
                  left: (window as any).isMobile ? '0' : 'auto',
                  zIndex: (window as any).isMobile ? 100 : 'auto',
                }}
                theme="dark"
                mode={(window as any).isMobile ? 'inline' : 'horizontal'}
                defaultSelectedKeys={['games']}
                onClick={(window as any).isMobile ? () => setMobileMenuVisible(false) : undefined}
              >
                <Menu.Item
                  key="games"
                  onClick={() => {
                    const path = (window as any).user === undefined ? '/try' : '/games';
                    history.push(path);
                  }}
                >
                  {t('menu.lorug.games')}
                </Menu.Item>

                <Menu.Item key="portal" onClick={() => history.push('/portal')}>
                  {t('menu.lorug.teacherportal')}
                </Menu.Item>

                <Menu.Item key="code" onClick={() => history.push('/code')}>
                  {t('menu.lorug.joingroup')}
                </Menu.Item>

                {currentUser?.id && (
                  <>
                    <Menu.Item key="progress" onClick={() => setModalVisible(true)}>
                      {t('menu.lorug.skilldata')}
                    </Menu.Item>

                    {/* Only show language and profile in desktop menu */}
                    {!(window as any).isMobile && (
                      <>
                        <Menu.Item key="profile">
                          <div
                            style={{
                              display: 'flex',
                              marginLeft: '100px',
                              paddingRight: '0',
                            }}
                          >
                            <RightContent isGameSite={true} />
                          </div>
                        </Menu.Item>
                      </>
                    )}
                  </>
                )}

                {/* Only show login in desktop menu */}
                {!currentUser?.id && !(window as any).isMobile && (
                  <Menu.Item key="login">
                    <Button
                      type="default"
                      style={{
                        marginBottom: '0',
                        fontSize: '16px',
                      }}
                    >
                      <a href="/user/login" style={{ color: 'black' }}>
                        {t('menu.login')}
                      </a>
                    </Button>
                  </Menu.Item>
                )}
              </Menu>
            ) : null}

            {/* Center login button for mobile when user is not logged in */}
            {(window as any).isMobile && !currentUser?.id && !mobileMenuVisible && (
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  flex: '1',
                }}
              >
                <Button
                  type="default"
                  size="small"
                  style={{
                    fontSize: '14px',
                    height: '32px',
                  }}
                  onClick={() => history.push('/user/login')}
                >
                  {t('menu.login')}
                </Button>
              </div>
            )}

            {/* Right side - Always visible controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                marginLeft: 'auto',
                gap: (window as any).isMobile ? '8px' : '12px',
                paddingRight: '10px',
                minWidth: (window as any).isMobile ? '100px' : 'auto',
                maxWidth: (window as any).isMobile ? '50%' : 'auto',
                overflow: 'visible',
              }}
            >
              {/* Mobile controls */}
              {(window as any).isMobile ? (
                <>
                  <div
                    style={{
                      minWidth: '40px',
                      maxWidth: '50px',
                      flexShrink: 1,
                      overflow: 'visible',
                    }}
                  >
                    <SelectLang />
                  </div>
                  {currentUser?.id && (
                    <div
                      style={{
                        minWidth: '36px',
                        maxWidth: '60px',
                        overflow: 'visible',
                        flex: '0 0 auto',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      <RightContent isGameSite={true} hideName={true} />
                    </div>
                  )}
                  <Button
                    type="text"
                    icon={<MenuOutlined style={{ fontSize: '18px', color: 'white' }} />}
                    onClick={() => setMobileMenuVisible(!mobileMenuVisible)}
                    style={{
                      minWidth: '28px',
                      maxWidth: '28px',
                      padding: '2px',
                      flexShrink: 0,
                      height: '32px',
                    }}
                  />
                </>
              ) : (
                /* Desktop controls - only for non-logged in users */
                <SelectLang />
              )}
            </div>
          </Header>
          <Content>
            <Outlet />
          </Content>
        </Layout>
      ) : (
        <Outlet />
      )}
    </>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(GamesLayout);
