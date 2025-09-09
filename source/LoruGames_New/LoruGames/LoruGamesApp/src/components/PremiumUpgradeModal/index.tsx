import { Button, Modal, Space, Typography } from 'antd';
import React from 'react';
import { useTranslation } from 'react-i18next';

import LoruShop from '@/pages/LoruShop';

const { Title, Paragraph } = Typography;

interface PremiumUpgradeModalProps {
  visible: boolean;
  onClose: () => void;
}

const PremiumUpgradeModal: React.FC<PremiumUpgradeModalProps> = ({ visible, onClose }) => {
  const { t } = useTranslation();

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={
        <div style={{ textAlign: 'center', alignContent: 'center' }}>
          <Space>
            <Button onClick={onClose}>
              {t('component.premium.modal.continue-free', 'Continue with free account')}
            </Button>
          </Space>
        </div>
      }
      width={'80%'}
      centered
    >
      <div style={{ padding: '20px 0' }}>
        <LoruShop></LoruShop>
      </div>
    </Modal>
  );
};

export default PremiumUpgradeModal;
