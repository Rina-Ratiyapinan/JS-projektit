import type { ConnectState } from '@/models/connect';
import type { CurrentUser } from '@/models/user';
import { Typography } from 'antd';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { Unity, useUnityContext } from 'react-unity-webgl';
import { connect, useParams } from 'umi';

import FeedbackModal from '@/components/Games/FeedBackModal';
import { AuthContext } from '@/layouts/GlobalWrapper';

import GameOverlayUi from './GameUiOverlay';
import JsGameContainer from './JsGameContainer/JsGameContainer';

import type { ConnectProps } from 'umi';
interface SecurityLayoutProps extends ConnectProps {
  loading?: boolean;
  currentUser?: CurrentUser;
}

// const AuthComponent: React.FC<AuthComponentProps> = ({
const Game: React.FC<SecurityLayoutProps> = ({}) => {
  const params = useParams();
  const gameInfo = {
    rootUrl: window.urls.storageGames,
    name: 'GName',
    folder: params.page || 'RoboPeli',
  };

  const authContextValue = useContext(AuthContext);

  // Check if the context value is defined (meaning you're within a Provider)
  if (authContextValue) {
    const { setSlackBtnEnabled } = useContext(AuthContext);
    setSlackBtnEnabled(false);
  }

  const [dimensions, setDimensions] = useState({
    height: window.innerHeight,
    width: window.innerWidth,
  });

  const [enableOrientationNagger, setEnableOrientationNagger] = useState(false);

  const [feedBackPrompt, setFeedBackPrompt] = useState(false);

  const [isUnityGame, setisUnityGame] = useState(true);

  //const [reactUnityInstance, setReactUnityInstance] = useState(null);
  // const [loadingProgression, setProgress] = useState(0);
  const rootUrl = 'https://loruplay.storage.googleapis.com/games/';
  const unityRef = useRef(null);
  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        height: window.innerHeight,
        width: window.innerWidth,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  //Tähän logiikka  joka  tunnistaa unitypelin  / JSpelin
  //jos js peli  niin  eri komponentti jossa tehtävälogiikat

  const { UNSAFE__unityInstance, unityProvider, sendMessage, loadingProgression, unload } =
    useUnityContext({
      loaderUrl: `https://storage.googleapis.com/loruplay/games/${gameInfo.folder}/Build/${gameInfo.folder}.loader.js`,
      dataUrl: `https://storage.googleapis.com/loruplay/games/${gameInfo.folder}/Build/${gameInfo.folder}.data.unityweb`,
      frameworkUrl: `https://storage.googleapis.com/loruplay/games/${gameInfo.folder}/Build/${gameInfo.folder}.framework.js.unityweb`,
      codeUrl: `https://storage.googleapis.com/loruplay/games/${gameInfo.folder}/Build/${gameInfo.folder}.wasm.unityweb`,
    });

  //Hack to work around unity instance error: TODO fix when issue fixed https://github.com/jeffreylanters/react-unity-webgl/issues/22
  //-----------------------------------------------------------------------------------------------
  const [unityInstance, setUnityInstance] = useState(UNSAFE__unityInstance);
  const observerRef = React.useRef<MutationObserver | null>(null);
  // UNSAFE__unityInstance turns null when unmounting, so we need to hold a reference to it
  // so we can call .Quit()

  useEffect(() => {
    if (UNSAFE__unityInstance) {
      setUnityInstance(UNSAFE__unityInstance);
      setEnableOrientationNagger(true);
    }
  }, [UNSAFE__unityInstance]);

  //hacs to create direct link for each game to be played anonym with direct game link

  // Attach an observer to move the canvas when it's removed. This is a bit dangerous -- the
  // observer doesn't clean itself up until the Unity canvas is removed, so if the removal dodges
  // this observer, it'll stay attached forever.
  useEffect(() => {
    //console.log(unityProvider.unityConfig.frameworkUrl)
    try {
      fetch(unityProvider.unityConfig.frameworkUrl, { method: 'HEAD' })
        .then((r) => {
          if (r.ok) {
            //console.log("File exists!");
            setisUnityGame(true);
            // If we've previously added an observer, disconnect it.
            observerRef.current?.disconnect();

            // We don't need to attach an observer if we don't have a Unity instance yet.
            if (!unityInstance) {
              return;
            }

            const observer = new MutationObserver((mutationsList) => {
              for (const mutation of mutationsList) {
                for (const removedNode of mutation.removedNodes) {
                  // Look through subtrees of removed nodes for the Unity canvas
                  const canvas = unityInstance.Module.canvas as HTMLCanvasElement;
                  if (removedNode.contains(canvas)) {
                    // We found the canvas, so we're done with the observer.
                    observer.disconnect();
                    if (!unityInstance) return;
                    if (unityInstance && typeof unityInstance.Quit === 'function') {
                      unityInstance
                        .Quit()
                        .then(() => {
                          document.body.removeChild(canvas);
                        })
                        .catch((e) => {
                          console.error(e || 'An error occurred while quitting Unity.');
                        });
                    } else {
                      console.error('Unable to quit Unity: Quit function not available.');
                      // Consider additional error handling or fallback logic here.
                    }

                    // Next, hide the canvas and move it elsewhere. The document body will work.
                    canvas.style.display = 'none';
                    document.body.appendChild(canvas);

                    // Clean up the Unity instance. Once finished, remove the canvas from the body.
                    if (!unityInstance) return;
                    unityInstance
                      .Quit()
                      .then(() => {
                        document.body.removeChild(canvas);
                      })
                      .catch((e) => {
                        console.error(e || 'An error occurred while quitting Unity.');
                      });
                  }
                }
              }
            });

            // When switching pages, the removed node will be close to the DOM root, so it's safest to observe
            // the whole body. However, it's more performance-intensive.
            observer.observe(document.body, { subtree: true, childList: true });

            // Set the observer ref to the observer so it's cleaned up if the effect runs again.
            return () => {
              observerRef.current = observer;
            };
          } else if (r.status === 404) {
            //console.log("File does not exist!");
            setisUnityGame(false);
          } else {
            //console.log("Some other status: ", r.status);
          }
        })
        .catch((e) => {
          console.log('Caught an error:', e);
        });
    } catch (e) {
      // This will catch other potential errors like CORS issues
      console.log('Caught an error:', e);
    }

    window.addEventListener('popstate', () => {
      if (unityInstance && typeof unityInstance.Quit === 'function') {
        // Check if Quit is available
        unityInstance
          .Quit()
          .then(() => {
            console.log('Unity quit successfully');
            return unload().catch((e) => console.error(e || 'An error occurred while unloading.'));
          })
          .then(() => {
            console.log('unloading unity');
          })
          .catch((e) => console.error(e || 'An error occurred while quitting Unity.'));
      } else {
        console.warn('Unity instance not ready to quit.');
      }
    });
  }, [unityInstance, unload]);

  // ---------------------------------------------------------------------------------------

  const Dispatch = (cmd, payload) => {
    //console.log(location.hostname, location.hostname == 'localhost');
    switch (cmd) {
      case 'Start':
        var goName = 'DataManager';
        var domain = location.hostname;
        domain = domain == 'localhost' ? `http://${domain}:8000` : domain;

        sendMessage(goName, 'EnableLogging', '');
        if (!window.utils.isDemoPage()) {
          let userId;
          if (!window.utils.isPlayPage()) {
            log(window.user.id);
            userId = window.user.id;
          } else if (localStorage.getItem('groupId')) {
            // INFO TEMP adding 'G' infront to destinguish id as groupId on a backend, since we are still using same api in Unity
            userId = 'G' + localStorage.getItem('groupId');
          }

          const urlParams = new URLSearchParams(window.location.search);
          let groupIdUrl = urlParams.get('groupId');
          if (groupIdUrl) userId = 'G' + groupIdUrl;

          sendMessage(goName, 'SetUserId', userId);
        }
        // window.reactUnityInstance.send(goName, 'SetDomainURL', domain);
        sendMessage(goName, 'GetPlayerData', '');

        break;
      case 'HandlePlayerData':
        // console.log(' - ', cmd, payload);
        break;

      case 'Quit':
        console.log(' - ', cmd, payload);
        break;
      case 'LogPlayerAction':
        const uid = 'Player1'; // window.firebase.auth().currentUser.uid;

        break;
      case 'LogMsg':
        if (payload === 'portraitAvailable') {
          setEnableOrientationNagger(false);
        }
        break;

      // INFO Made by Miika A -------------- Vie GroupId:n ja sähköpostin unitry webglään
      case 'GetGroupId':
        var goName = 'DataManager';
        var domain = location.hostname;
        // var { domain } = window.document;
        domain = domain == 'localhost' ? `http://${domain}:8000` : domain;

        sendMessage(goName, 'EnableLogging', '');

        if (!window.utils.isDemoPage()) {
          let groupId;
          if (!window.utils.isPlayPage() && window.user.activeGroup != undefined) {
            groupId = window.user.activeGroup.id;
            sendMessage(goName, 'SetUserEmail', window.user.email);
          }
          if (window.utils.isPlayPage() && localStorage.getItem('groupId') != undefined) {
            groupId = localStorage.getItem('groupId');
          }
          const urlParams = new URLSearchParams(window.location.search);
          let groupIdUrl = urlParams.get('groupId');
          if (groupIdUrl) groupId = groupIdUrl;
          sendMessage(goName, 'SetGroupId', groupId);
        }

        break;
      //------------------------

      default:
        console.log('Didnt find -', cmd);
        break;
    }
  };
  window.Dispatch = Dispatch;

  const handleMuteToggle = () => {
    sendMessage('MykistaAanetNappi', 'VaihdaAaniTila', '');
  };

  const handleBackButton = () => {
    sendMessage('TakaisinNappi', 'Takaisin', '');
  };

  const handleFullscreen = () => {
    const elem = document.documentElement; // Fullscreen for the entire page
    if (!document.fullscreenElement) {
      if (elem.requestFullscreen) {
        elem.requestFullscreen();
      } else if (elem.webkitRequestFullscreen) {
        // Safari
        elem.webkitRequestFullscreen();
      } else if (elem.msRequestFullscreen) {
        // IE11
        elem.msRequestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if (document.webkitExitFullscreen) {
        // Safari
        document.webkitExitFullscreen();
      } else if (document.msExitFullscreen) {
        // IE11
        document.msExitFullscreen();
      }
    }
  };

  return (
    <>
      <GameOverlayUi
        handleMuteToggle={handleMuteToggle}
        handleBackButton={handleBackButton}
        handleFullscreen={handleFullscreen}
        enableOrientationNagger={enableOrientationNagger}
      />
      <FeedbackModal gameName={gameInfo.folder} visible={feedBackPrompt} />
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center', // Center vertically
          justifyContent: 'center', // Center horizontally
        }}
      >
        {/* Other content that should be above the game */}

        <div
          style={{
            height: '100%',
            width: '100%',
            maxHeight: dimensions.width * 1.5,
            maxWidth: dimensions.height * 2.2,
          }}
        >
          {!isUnityGame ? (
            <>
              <div
                style={{ height: '100%', width: '100%', overflow: 'hidden', background: 'white' }}
              >
                <JsGameContainer />
              </div>
            </>
          ) : unityProvider ? (
            <div style={{ height: '100%' }}>
              {loadingProgression < 0.99 ? (
                <div
                  style={{
                    display: 'flex',
                    flexFlow: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: '#FFF',
                    width: '100%',
                    height: '100%',
                    position: 'absolute',
                    zIndex: 3,
                  }}
                >
                  <Typography.Title style={{ color: '#FFF', whiteSpace: 'pre-wrap' }}>
                    Loading{'.'.repeat(loadingProgression % 10)}
                    {' '.repeat(6 - (loadingProgression % 10))}{' '}
                    {Math.round(loadingProgression * 100)}%
                  </Typography.Title>
                </div>
              ) : null}
              <Unity
                unityProvider={unityProvider}
                ref={unityRef}
                tabIndex={1}
                //matchWebGLToCanvasSize={false}
                style={{
                  height: '100%',
                  width: '100%',
                }}
              />
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </>
  );
};

export default connect(({ user }: ConnectState) => ({
  currentUser: user.currentUser,
}))(Game);
