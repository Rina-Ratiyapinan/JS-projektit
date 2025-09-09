import { Button, Typography } from 'antd';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import PremiumUpgradeModal from './PremiumUpgradeModal';

interface PremiumUpgradePromptProps {
  message?: string;
  buttonText?: string;
  onUpgrade?: () => void;
  style?: React.CSSProperties;
}

const PremiumUpgradePrompt: React.FC<PremiumUpgradePromptProps> = ({
  message,
  buttonText,
  onUpgrade,
  style,

}) => {
  const { t } = useTranslation();
  const [modalVisible, setModalVisible] = useState(false);

  const defaultUpgrade = () => {
    setModalVisible(true);
  };

  return (
    <>
      <div style={{ textAlign: 'center', padding: '20px', ...style }}>
        <Typography.Paragraph>{message || t('component.premium.create-groups-limit')}</Typography.Paragraph>
        <Button
          type="primary"
          style={{ backgroundColor: '#00bebc', borderColor: '#00bebc' }}
          onClick={onUpgrade || defaultUpgrade}
        >
          {buttonText || t('component.premium.upgrade-button')}
        </Button>
      </div>

      <PremiumUpgradeModal visible={modalVisible} onClose={() => setModalVisible(false)} />
    </>
  );
};

export default PremiumUpgradePrompt;
