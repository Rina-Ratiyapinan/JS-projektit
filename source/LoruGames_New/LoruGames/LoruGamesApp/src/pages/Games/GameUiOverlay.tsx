import { Button } from 'antd';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';

import {
  ArrowLeftOutlined,
  FullscreenOutlined,
  SoundOutlined,
  SoundTwoTone,
} from '@ant-design/icons';

type GameOverlayUiProps = {
  handleMuteToggle: () => void;
  handleBackButton: () => void;
  handleFullscreen: () => void;
  enableOrientationNagger: boolean;
};

const GameOverlayUi: React.FC<GameOverlayUiProps> = ({
  handleMuteToggle,
  handleBackButton,
  handleFullscreen,
  enableOrientationNagger: enableOrientationNagger,
}) => {
  const [showOverlay, setShowOverlay] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    console.log('set nagger', enableOrientationNagger);
    const checkOrientation = () => {
      if (!enableOrientationNagger) return;
      if (screen.orientation) {
        // Modern browsers
        setShowOverlay(screen.orientation.type.startsWith('portrait'));
      } else {
        // Fallback for older browsers
        setShowOverlay(window.innerWidth < window.innerHeight);
      }
    };

    // Initial check
    checkOrientation();

    // Listen for orientation changes
    window.addEventListener('orientationchange', checkOrientation);
    window.addEventListener('resize', checkOrientation); // Still listen for resize for window changes

    if (!enableOrientationNagger) {
      setShowOverlay(false);
    }

    // Clean up the event listener
    return () => {
      window.removeEventListener('orientationchange', checkOrientation);
      window.removeEventListener('resize', checkOrientation);
    };
  }, [enableOrientationNagger]);

  const toggleMute = () => {
    handleMuteToggle();
    setIsMuted(!isMuted);
  };

  return (
    <>
      {showOverlay && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: '#fff',
              padding: '2rem',
              borderRadius: '8px',
              textAlign: 'center',
            }}
          >
            <h2 style={{ marginBottom: '1rem' }}>{t('games.orientationNagger')}</h2>
          </div>
        </div>
      )}
      <div style={{ position: 'absolute', top: 10, left: 10, zIndex: 10000 }}>
        <Button type="primary" onClick={handleBackButton}>
          <ArrowLeftOutlined />
        </Button>
      </div>
      <div style={{ position: 'absolute', top: 10, right: 10, zIndex: 10000 }}>
        <Button onClick={toggleMute}>{isMuted ? <SoundOutlined /> : <SoundTwoTone />}</Button>
        <Button onClick={handleFullscreen}>
          <FullscreenOutlined />
        </Button>
      </div>
    </>
  );
};

export default GameOverlayUi;
